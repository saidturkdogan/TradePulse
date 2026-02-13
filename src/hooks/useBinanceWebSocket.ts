import { useState, useEffect, useRef, useCallback } from 'react';
import { Trade, CandleData, Stats } from '@/types/market';

const WS_URL = 'wss://stream.binance.com:9443/ws/btcusdt@trade';
const MAX_DATA_POINTS = 200;
const MAX_PRICE_HISTORY = 500;
const CANDLE_INTERVAL_MS = 1000;

interface WebSocketData {
    e: string;
    E: number;
    s: string;
    t: number;
    p: string;
    q: string;
    b: number;
    a: number;
    T: number;
    m: boolean;
    M: boolean;
}

interface UseBinanceWebSocketReturn {
    currentPrice: number | null;
    priceChange: number;
    priceChangePercent: number;
    priceDirection: 'up' | 'down' | 'neutral';
    chartData: CandleData[];
    recentTrades: Trade[];
    stats: Stats;
    connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
    lastUpdate: Date | null;
}

export function useBinanceWebSocket(): UseBinanceWebSocketReturn {
    const [currentPrice, setCurrentPrice] = useState<number | null>(null);
    const [priceChange, setPriceChange] = useState<number>(0);
    const [priceChangePercent, setPriceChangePercent] = useState<number>(0);
    const [priceDirection, setPriceDirection] = useState<'up' | 'down' | 'neutral'>('neutral');
    const [chartData, setChartData] = useState<CandleData[]>([]);
    const [recentTrades, setRecentTrades] = useState<Trade[]>([]);
    const [stats, setStats] = useState<Stats>({
        high24h: 0,
        low24h: 0,
        volume24h: 0,
        tradeCount: 0,
        avgPrice: 0,
        buyVolume: 0,
        sellVolume: 0,
    });
    const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('connecting');
    const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

    const wsRef = useRef<WebSocket | null>(null);
    const prevPriceRef = useRef<number | null>(null);
    const priceHistoryRef = useRef<number[]>([]);

    const candleRef = useRef<{
        openTime: number;
        open: number;
        high: number;
        low: number;
        close: number;
        volume: number;
        buyVolume: number;
        sellVolume: number;
        trades: number;
    } | null>(null);

    const candleIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const tradeCountRef = useRef<number>(0);
    const volumeRef = useRef<number>(0);
    const buyVolumeRef = useRef<number>(0);
    const sellVolumeRef = useRef<number>(0);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const reconnectAttemptsRef = useRef<number>(0);

    const flushCandle = useCallback(() => {
        const candle = candleRef.current;
        if (!candle || candle.trades === 0) return;

        const candleData: CandleData = {
            time: new Date(candle.openTime).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            }),
            timestamp: candle.openTime,
            open: candle.open,
            high: candle.high,
            low: candle.low,
            close: candle.close,
            price: candle.close,
            volume: parseFloat(candle.volume.toFixed(6)),
            trades: candle.trades,
            buyVolume: parseFloat(candle.buyVolume.toFixed(6)),
            sellVolume: parseFloat(candle.sellVolume.toFixed(6)),
        };

        setChartData((prev) => {
            const newData = [...prev, candleData];
            return newData.length > MAX_DATA_POINTS ? newData.slice(-MAX_DATA_POINTS) : newData;
        });

        candleRef.current = {
            openTime: Date.now(),
            open: candle.close,
            high: candle.close,
            low: candle.close,
            close: candle.close,
            volume: 0,
            buyVolume: 0,
            sellVolume: 0,
            trades: 0,
        };
    }, []);

    const connect = useCallback(() => {
        if (wsRef.current?.readyState === WebSocket.OPEN) return;

        setConnectionStatus('connecting');

        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
            setConnectionStatus('connected');
            reconnectAttemptsRef.current = 0;

            if (candleIntervalRef.current) clearInterval(candleIntervalRef.current);
            candleIntervalRef.current = setInterval(flushCandle, CANDLE_INTERVAL_MS);
        };

        ws.onmessage = (event) => {
            try {
                const data: WebSocketData = JSON.parse(event.data);
                if (!data.p || !data.q) return;

                const price = parseFloat(data.p);
                const quantity = parseFloat(data.q);
                const isBuyerMaker = data.m;
                const isBuy = !isBuyerMaker;
                const tradeTime = data.T;

                if (prevPriceRef.current !== null) {
                    if (price > prevPriceRef.current) setPriceDirection('up');
                    else if (price < prevPriceRef.current) setPriceDirection('down');
                }

                prevPriceRef.current = price;
                priceHistoryRef.current.push(price);
                if (priceHistoryRef.current.length > MAX_PRICE_HISTORY) {
                    priceHistoryRef.current.shift();
                }

                const firstPrice = priceHistoryRef.current[0];
                const change = price - firstPrice;
                const changePercent = (change / firstPrice) * 100;

                tradeCountRef.current += 1;
                volumeRef.current += quantity;

                if (!candleRef.current) {
                    candleRef.current = {
                        openTime: tradeTime,
                        open: price,
                        high: price,
                        low: price,
                        close: price,
                        volume: 0,
                        buyVolume: 0,
                        sellVolume: 0,
                        trades: 0,
                    };
                }

                const candle = candleRef.current;
                candle.close = price;
                candle.high = Math.max(candle.high, price);
                candle.low = Math.min(candle.low, price);
                candle.volume += quantity;
                candle.trades += 1;

                if (isBuy) {
                    candle.buyVolume += quantity;
                    buyVolumeRef.current += quantity;
                } else {
                    candle.sellVolume += quantity;
                    sellVolumeRef.current += quantity;
                }

                setCurrentPrice(price);
                setPriceChange(change);
                setPriceChangePercent(changePercent);
                setLastUpdate(new Date(tradeTime));

                const prices = priceHistoryRef.current;
                const avg = prices.length > 0
                    ? prices.reduce((a, b) => a + b, 0) / prices.length
                    : 0;

                setStats({
                    high24h: Math.max(...prices),
                    low24h: Math.min(...prices),
                    volume24h: volumeRef.current,
                    tradeCount: tradeCountRef.current,
                    avgPrice: avg,
                    buyVolume: buyVolumeRef.current,
                    sellVolume: sellVolumeRef.current,
                });

                const trade: Trade = {
                    id: data.t,
                    price,
                    quantity,
                    time: new Date(tradeTime).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false,
                    }),
                    isBuy: isBuy,
                };

                setRecentTrades((prev) => {
                    const newTrades = [trade, ...prev];
                    return newTrades.slice(0, 20);
                });

            } catch (err) {
                console.error('WebSocket error:', err);
            }
        };

        ws.onclose = () => {
            setConnectionStatus('disconnected');
            if (candleIntervalRef.current) clearInterval(candleIntervalRef.current);

            const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000);
            reconnectAttemptsRef.current += 1;

            reconnectTimeoutRef.current = setTimeout(() => {
                connect();
            }, delay);
        };

        ws.onerror = (err) => {
            console.error('WebSocket error:', err);
            setConnectionStatus('error');
        };
    }, [flushCandle]);

    useEffect(() => {
        connect();

        return () => {
            if (candleIntervalRef.current) clearInterval(candleIntervalRef.current);
            if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, [connect]);

    return {
        currentPrice,
        priceChange,
        priceChangePercent,
        priceDirection,
        chartData,
        recentTrades,
        stats,
        connectionStatus,
        lastUpdate,
    };
}
