import React from 'react';
import { formatPrice, formatCompactNumber } from '@/utils/formatters';
import { Badge } from '@/components/reui/badge';
import { StatsPanelProps } from './types';

const StatsPanel: React.FC<StatsPanelProps> = ({ stats, currentPrice }) => {
    const buyRatio =
        stats.buyVolume + stats.sellVolume > 0
            ? (stats.buyVolume / (stats.buyVolume + stats.sellVolume)) * 100
            : 50;

    const statCards = [
        {
            label: 'High',
            value: stats.high24h > 0 ? `$${formatPrice(stats.high24h)}` : '--',
            color: 'text-green-400',
            iconPath: 'M5 10l7-7m0 0l7 7m-7-7v18',
        },
        {
            label: 'Low',
            value: stats.low24h > 0 ? `$${formatPrice(stats.low24h)}` : '--',
            color: 'text-red-400',
            iconPath: 'M19 14l-7 7m0 0l-7-7m7 7V3',
        },
        {
            label: 'Avg Price',
            value: stats.avgPrice > 0 ? `$${formatPrice(stats.avgPrice)}` : '--',
            color: 'text-accent-cyan',
            iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
        },
        {
            label: 'Trades',
            value: formatCompactNumber(stats.tradeCount),
            color: 'text-accent-purple',
            iconPath: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z',
        },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                {statCards.map((stat) => (
                    <div key={stat.label} className="glass-card rounded-xl p-5 hover:bg-bg-card-hover transition-colors duration-200">
                        <div className="flex items-center gap-2.5 mb-2.5">
                            <svg className={`w-5 h-5 ${stat.color} opacity-80`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.iconPath} />
                            </svg>
                            <span className="text-text-muted text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
                        </div>
                        <p className={`${stat.color} font-bold text-lg font-mono tabular-nums tracking-tight`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="glass-card rounded-xl p-6">
                <p className="text-text-muted text-xs font-semibold uppercase tracking-wider mb-4">Buy / Sell Ratio</p>
                <div className="flex gap-1 h-4 rounded-full overflow-hidden bg-bg-primary/50 p-0.5 border border-border-primary/50">
                    <div
                        className="h-full rounded-l-full transition-all duration-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]"
                        style={{ width: `${buyRatio}%`, background: 'linear-gradient(90deg, #16a34a, #22c55e)' }}
                    />
                    <div
                        className="h-full rounded-r-full transition-all duration-500 flex-1 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                        style={{ background: 'linear-gradient(90deg, #ef4444, #dc2626)' }}
                    />
                </div>
                <div className="flex justify-between text-xs mt-3 px-1">
                    <Badge variant="success-light" size="sm" className="bg-green-500/10 text-green-400 border-0 font-medium px-2">
                        Buy {buyRatio.toFixed(1)}%
                    </Badge>
                    <Badge variant="destructive-light" size="sm" className="bg-red-500/10 text-red-400 border-0 font-medium px-2">
                        Sell {(100 - buyRatio).toFixed(1)}%
                    </Badge>
                </div>
            </div>

            <div className="glass-card rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-text-muted text-xs font-semibold uppercase tracking-wider">Total Volume</p>
                    <span className="text-xs text-text-muted font-mono bg-bg-primary/50 px-2 py-0.5 rounded">24H</span>
                </div>

                <p className="text-accent-cyan font-bold text-2xl font-mono tabular-nums tracking-tight">
                    {stats.volume24h > 0 ? stats.volume24h.toFixed(4) : '0.0000'}
                    <span className="text-text-muted text-base font-normal ml-2">BTC</span>
                </p>
                {currentPrice && stats.volume24h > 0 && (
                    <p className="text-text-muted text-sm mt-2 font-medium">
                        &asymp; ${formatCompactNumber(stats.volume24h * currentPrice)} USDT
                    </p>
                )}
            </div>
        </div>
    );
};

export default StatsPanel;
