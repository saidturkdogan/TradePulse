import React, { memo } from 'react';
import { formatPrice } from '@/utils/formatters';
import { Badge } from '@/components/reui/badge';
import { TradeListProps } from './types';

const TradeList: React.FC<TradeListProps> = memo(({ recentTrades }) => {
    return (
        <div className="glass-card rounded-2xl p-6 flex-1 min-h-0 flex flex-col">
            <div className="flex items-center justify-between mb-4 shrink-0">
                <h2 className="text-lg font-bold text-text-primary">Recent Trades</h2>
                <Badge variant="outline" size="sm" className="text-text-muted font-mono border-border-accent text-xs px-2">
                    {recentTrades.length > 0 ? 'Live Feed' : 'Waiting...'}
                </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 py-2.5 px-3 bg-bg-primary/40 rounded-lg text-text-muted text-xs font-semibold uppercase tracking-wider shrink-0 mb-2">
                <span>Price (USDT)</span>
                <span className="text-right">Amount (BTC)</span>
                <span className="text-right">Time</span>
            </div>

            <div className="flex-1 overflow-y-auto min-h-0 pr-1">
                {recentTrades.length > 0 ? (
                    recentTrades.map((trade) => (
                        <div
                            key={trade.id}
                            className="grid grid-cols-3 gap-4 py-2 px-3 border-b border-border-primary/30 last:border-0 transition-colors duration-100 hover:bg-bg-card-hover/40 items-center"
                        >
                            <span className={`text-sm font-mono font-bold tabular-nums ${trade.isBuy ? 'text-green-400' : 'text-red-400'}`}>
                                {formatPrice(trade.price)}
                            </span>
                            <span className="text-sm font-mono text-text-primary/90 text-right tabular-nums">
                                {trade.quantity.toFixed(5)}
                            </span>
                            <span className="text-xs font-mono text-text-muted text-right tabular-nums">
                                {trade.time}
                            </span>
                        </div>
                    ))
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-text-muted/50 text-sm animate-pulse gap-2">
                        <div className="w-8 h-8 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
                        <span>Waiting for trade data...</span>
                    </div>
                )}
            </div>
        </div>
    );
});

export default TradeList;
