import React, { useState, useMemo } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
    TooltipProps,
} from 'recharts';
import { formatPrice } from '@/utils/formatters';
import { CandleData } from '@/types/market';
import { PriceChartProps } from './types';

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload as CandleData;
    const isPositive = data.close >= data.open;

    return (
        <div className="glass-card rounded-xl p-4 shadow-2xl border border-border-accent/50">
            <p className="text-text-muted text-xs mb-2.5 font-medium">{data.time}</p>
            <div className="space-y-2">
                <div className="flex justify-between gap-8">
                    <span className="text-text-muted text-sm">Price</span>
                    <span className={`font-bold text-sm tabular-nums ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                        ${formatPrice(data.price)}
                    </span>
                </div>
                <div className="flex justify-between gap-8">
                    <span className="text-text-muted text-sm">High</span>
                    <span className="text-green-400 font-mono text-sm tabular-nums">${formatPrice(data.high)}</span>
                </div>
                <div className="flex justify-between gap-8">
                    <span className="text-text-muted text-sm">Low</span>
                    <span className="text-red-400 font-mono text-sm tabular-nums">${formatPrice(data.low)}</span>
                </div>
                <div className="flex justify-between gap-8">
                    <span className="text-text-muted text-sm">Volume</span>
                    <span className="text-accent-cyan font-mono text-sm tabular-nums">{data.volume.toFixed(4)}</span>
                </div>
            </div>
        </div>
    );
};

const PriceChart: React.FC<PriceChartProps> = ({ chartData }) => {
    const [selectedRange, setSelectedRange] = useState<number>(1);

    const filteredData = useMemo(() => {
        if (chartData.length < 5) return chartData;
        const points = selectedRange === 1 ? 50 : 200;
        return chartData.slice(-points);
    }, [chartData, selectedRange]);

    const { minPrice, maxPrice, avgPrice } = useMemo(() => {
        if (filteredData.length === 0)
            return { minPrice: 0, maxPrice: 0, avgPrice: 0 };

        let min = Infinity;
        let max = -Infinity;
        let sum = 0;

        for (const d of filteredData) {
            if (d.low < min) min = d.low;
            if (d.high > max) max = d.high;
            sum += d.close;
        }

        const range = max - min;
        const padding = range === 0 ? max * 0.001 : range * 0.1;

        return {
            minPrice: min - padding,
            maxPrice: max + padding,
            avgPrice: sum / filteredData.length,
        };
    }, [filteredData]);

    const isOverallPositive =
        filteredData.length >= 2
            ? filteredData[filteredData.length - 1].close >= filteredData[0].open
            : true;

    const gradientColor = isOverallPositive ? '#22c55e' : '#ef4444';
    const strokeColor = isOverallPositive ? '#4ade80' : '#f87171';

    return (
        <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 shrink-0">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-text-primary">Price Chart</h2>
                    <span className="text-text-muted text-sm flex items-center gap-1.5">
                        Live BTC/USDT
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    </span>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-bg-primary/70 p-1 border border-border-primary/60">
                    {[
                        { label: 'Last 50', value: 1 },
                        { label: 'Last 200', value: 2 },
                    ].map((btn) => (
                        <button
                            key={btn.value}
                            type="button"
                            onClick={() => setSelectedRange(btn.value)}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${selectedRange === btn.value
                                    ? 'bg-accent-blue text-white shadow-md'
                                    : 'text-text-muted hover:text-text-primary hover:bg-bg-card-hover'
                                }`}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 w-full min-h-0 relative">
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={gradientColor} stopOpacity={0.3} />
                                    <stop offset="50%" stopColor={gradientColor} stopOpacity={0.1} />
                                    <stop offset="100%" stopColor={gradientColor} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(30, 41, 59, 0.3)" vertical={false} />
                            <XAxis
                                dataKey="time"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 12 }}
                                minTickGap={60}
                            />
                            <YAxis
                                domain={[minPrice, maxPrice]}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 12 }}
                                tickFormatter={(val: number) => `$${formatPrice(val)}`}
                                orientation="right"
                                width={85}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <ReferenceLine y={avgPrice} stroke="#64748b" strokeDasharray="5 5" strokeOpacity={0.3} />
                            <Area
                                type="monotone"
                                dataKey="close"
                                stroke={strokeColor}
                                strokeWidth={2}
                                fill="url(#priceGradient)"
                                isAnimationActive={false}
                                dot={false}
                                activeDot={{ r: 4, fill: strokeColor, stroke: '#0a0e17', strokeWidth: 2 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-bg-card/20 rounded-xl backdrop-blur-sm">
                        <div className="text-center">
                            <div className="w-10 h-10 rounded-full border-4 border-accent-blue/30 border-t-accent-blue animate-spin mx-auto mb-3" />
                            <p className="text-text-muted text-sm">Loading market data...</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PriceChart;
