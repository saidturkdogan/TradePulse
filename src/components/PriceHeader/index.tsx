import React from 'react';
import { formatPrice } from '@/utils/formatters';
import { Badge } from '@/components/reui/badge';
import { PriceHeaderProps } from './types';

const PriceHeader: React.FC<PriceHeaderProps> = ({
    currentPrice,
    priceChange,
    priceChangePercent,
    priceDirection,
    connectionStatus,
    lastUpdate,
}) => {
    const isPositive = priceChange >= 0;
    const directionClass =
        priceDirection === 'up' ? 'flash-green' : priceDirection === 'down' ? 'flash-red' : '';

    const connectionLabel =
        connectionStatus === 'connected' ? 'Connected' : connectionStatus === 'connecting' ? 'Connecting...' : 'Disconnected';
    const connectionColor =
        connectionStatus === 'connected' ? 'text-green-400' : connectionStatus === 'connecting' ? 'text-yellow-400' : 'text-red-400';
    const dotColor =
        connectionStatus === 'connected' ? 'bg-green-500' : connectionStatus === 'connecting' ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div className="glass-card rounded-2xl px-6 py-5 sm:px-8 sm:py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                            <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                                <path d="M11.5 11.5V7.5H13.5C14.05 7.5 14.5 7.95 14.5 8.5V10.5C14.5 11.05 14.05 11.5 13.5 11.5H11.5ZM11.5 16.5V12.5H14C14.55 12.5 15 12.95 15 13.5V15.5C15 16.05 14.55 16.5 14 16.5H11.5ZM9 20V18H10.5V6H9V4H12V6H13.5C15.16 6 16.5 7.34 16.5 9V10C16.5 10.83 16.17 11.58 15.63 12.13C16.37 12.7 16.85 13.6 16.95 14.59C17.15 16.43 15.78 18 14 18H12V20H9Z" />
                            </svg>
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-bg-card ${dotColor} ${connectionStatus === 'connected' ? 'animate-pulse-live' : ''}`} />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-2xl font-bold tracking-tight text-text-primary">BTC / USDT</h1>
                            <Badge variant="info-light" size="sm" className="uppercase tracking-wider bg-accent-blue/10 text-accent-blue border-0 text-[11px]">
                                Binance
                            </Badge>
                            <Badge variant="success-light" size="sm" className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-400 border-0 text-[11px]">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-live" />
                                Live
                            </Badge>
                        </div>
                        <p className="text-text-muted text-sm mt-1">Bitcoin / Tether USD &bull; Spot</p>
                    </div>
                </div>

                <div className="flex flex-col items-center md:items-end lg:items-center px-4">
                    <div className={`text-4xl sm:text-5xl font-black tabular-nums tracking-tight transition-all duration-150 ${directionClass}`}>
                        {currentPrice ? (
                            <>
                                <span className="text-text-muted text-2xl mr-1">$</span>
                                {formatPrice(currentPrice)}
                            </>
                        ) : (
                            <span className="shimmer inline-block w-56 h-12 rounded-lg bg-bg-card" />
                        )}
                    </div>
                    {currentPrice && (
                        <div className="mt-2 flex items-center gap-3">
                            <span className={`text-lg font-semibold tabular-nums ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                {isPositive ? '+' : ''}{formatPrice(priceChange)}
                            </span>
                            <Badge
                                variant={isPositive ? 'success-light' : 'destructive-light'}
                                size="sm"
                                className={`font-bold tabular-nums text-sm px-2 py-0.5 ${isPositive ? 'bg-green-500/15 text-green-400 border-0' : 'bg-red-500/15 text-red-400 border-0'}`}
                            >
                                {isPositive ? '▲' : '▼'} {Math.abs(priceChangePercent).toFixed(2)}%
                            </Badge>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-8 text-right hidden lg:flex">
                    <div>
                        <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Last Update</p>
                        <p className="text-text-secondary text-base font-mono tabular-nums">
                            {lastUpdate ? lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : '--:--:--'}
                        </p>
                    </div>
                    <div className="h-10 w-px bg-border-primary/60" />
                    <div>
                        <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Status</p>
                        <p className={`text-base font-medium ${connectionColor}`}>{connectionLabel}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceHeader;
