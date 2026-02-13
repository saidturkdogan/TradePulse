import { useBinanceWebSocket } from './hooks/useBinanceWebSocket';
import PriceHeader from './components/PriceHeader';
import PriceChart from './components/PriceChart';
import VolumeChart from './components/VolumeChart';
import StatsPanel from './components/StatsPanel';
import TradeList from './components/TradeList';

function App() {
    const {
        currentPrice,
        priceChange,
        priceChangePercent,
        priceDirection,
        chartData,
        recentTrades,
        stats,
        connectionStatus,
        lastUpdate,
    } = useBinanceWebSocket();

    return (
        <div className="h-screen bg-bg-primary isolate w-full flex flex-col overflow-hidden">
            <div className="h-0.5 w-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan shrink-0" />

            <div className="flex-1 w-full flex flex-col p-4 sm:p-6 lg:p-8 gap-6 overflow-hidden">
                <div className="shrink-0">
                    <PriceHeader
                        currentPrice={currentPrice}
                        priceChange={priceChange}
                        priceChangePercent={priceChangePercent}
                        priceDirection={priceDirection}
                        connectionStatus={connectionStatus}
                        lastUpdate={lastUpdate}
                    />
                </div>

                <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-4 gap-6">
                    <div className="xl:col-span-3 flex flex-col gap-6 min-h-0">
                        <div className="flex-1 min-h-0">
                            <PriceChart chartData={chartData} />
                        </div>
                        <div className="h-[200px] shrink-0">
                            <VolumeChart chartData={chartData} />
                        </div>
                    </div>

                    <aside className="xl:col-span-1 flex flex-col gap-6 min-h-0 overflow-hidden">
                        <StatsPanel stats={stats} currentPrice={currentPrice} />
                        <TradeList recentTrades={recentTrades} />
                    </aside>
                </div>

                <footer className="shrink-0 text-center pt-2">
                    <p className="text-text-muted text-[10px] opacity-60">
                        Live BTCUSDT data via Binance WebSocket
                    </p>
                </footer>
            </div>
        </div>
    );
}

export default App;
