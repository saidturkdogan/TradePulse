import React from 'react';
import { formatPrice } from '@/utils/formatters';
import { Badge } from '@/components/reui/badge';
import { PriceHeaderProps } from './types';

import btcLogo from '@/assets/btc.svg';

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

    const CONNECTION_CONFIG = {
        connected: {
            label: 'Connected',
            color: 'text-green-400',
            dotColor: 'bg-green-500',
        },
        connecting: {
            label: 'Connecting...',
            color: 'text-yellow-400',
            dotColor: 'bg-yellow-500',
        },
        disconnected: {
            label: 'Disconnected',
            color: 'text-red-400',
            dotColor: 'bg-red-500',
        },
    } as const;

    const { label: connectionLabel, color: connectionColor, dotColor } =
        CONNECTION_CONFIG[connectionStatus as keyof typeof CONNECTION_CONFIG] || CONNECTION_CONFIG.disconnected;

    return (
        <div className="glass-card rounded-2xl px-6 py-5 sm:px-8 sm:py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                    <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                            <img src={btcLogo} alt="BTC" className="w-full h-full object-cover rounded-full" />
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
