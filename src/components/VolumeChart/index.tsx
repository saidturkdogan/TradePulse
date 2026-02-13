import React, { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
    Cell,
    Tooltip,
    TooltipProps,
} from 'recharts';
import { CandleData } from '@/types/market';
import { VolumeChartProps } from './types';

interface VolumeDataPoint {
    time: string;
    volume: number;
    isGreen: boolean;
}

const VolumeTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
    const data = payload[0].payload as VolumeDataPoint;
    return (
        <div className="glass-card rounded-lg px-3 py-2 shadow-xl border border-border-accent/50">
            <p className="text-text-muted text-xs mb-1">{data.time}</p>
            <p className="text-accent-cyan text-sm font-mono font-bold tabular-nums">
                {data.volume.toFixed(5)} BTC
            </p>
        </div>
    );
};

const VolumeChart: React.FC<VolumeChartProps> = ({ chartData }) => {
    const volumeData = useMemo(() => {
        return chartData.slice(-60).map((d) => ({
            time: d.time,
            volume: d.volume,
            isGreen: d.close >= d.open,
        }));
    }, [chartData]);

    return (
        <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-2 shrink-0">
                <div>
                    <h2 className="text-lg font-bold text-text-primary">Volume</h2>
                </div>
                <p className="text-text-muted text-xs">Last 60 candles</p>
            </div>

            <div className="flex-1 min-h-0 w-full">
                {volumeData.length > 1 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={volumeData} margin={{ top: 5, right: 5, left: 5, bottom: 0 }}>
                            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={false} />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#64748b', fontSize: 10 }}
                                tickFormatter={(val: number) => val.toFixed(3)}
                                orientation="right"
                                width={50}
                            />
                            <Tooltip content={<VolumeTooltip />} />
                            <Bar dataKey="volume" radius={[2, 2, 0, 0]} maxBarSize={14}>
                                {volumeData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.isGreen ? 'rgba(34, 197, 94, 0.6)' : 'rgba(239, 68, 68, 0.6)'}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center">
                        <p className="text-text-muted text-sm">Loading volume data...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VolumeChart;
