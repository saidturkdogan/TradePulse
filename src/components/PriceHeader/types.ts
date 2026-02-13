export interface PriceHeaderProps {
    currentPrice: number | null;
    priceChange: number;
    priceChangePercent: number;
    priceDirection: 'up' | 'down' | 'neutral';
    connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
    lastUpdate: Date | null;
}
