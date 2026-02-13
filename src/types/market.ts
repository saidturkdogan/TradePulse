export interface Trade {
    id: number;
    price: number;
    quantity: number;
    time: string;
    isBuy: boolean;
}

export interface CandleData {
    time: string;
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
    price: number;
    volume: number;
    trades: number;
    buyVolume: number;
    sellVolume: number;
}

export interface Stats {
    high24h: number;
    low24h: number;
    volume24h: number;
    tradeCount: number;
    avgPrice: number;
    buyVolume: number;
    sellVolume: number;
}
