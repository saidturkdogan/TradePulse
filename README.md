# Binance BTC/USDT Live Dashboard

A modern, high-performance cryptocurrency trading dashboard built with React, TypeScript, and Tailwind CSS. It connects to the Binance WebSocket API to provide real-time price updates, interactive charts, and detailed trading statistics for the BTC/USDT pair.

## 🚀 Features

- **Real-Time Data**: Live price updates via Binance WebSocket API with sub-second latency.
- **Interactive Charts**:
  - Dynamic Area Chart for price action (OHLC based).
  - Color-coded Volume Bar Chart showing buy/sell pressure.
- **Advanced Statistics**:
  - 24h High/Low prices.
  - Volume Analysis (Buy vs Sell volume).
  - Real-time trade feed.
- **Modern UI/UX**:
  - Full-screen dashboard layout.
  - Glassmorphism design elements.
  - Fully responsive for desktop and mobile.
  - Optimized for performance with `React.memo` and `useMemo`.

## 🛠 Tech Stack

- **React 18**: Core UI library.
- **TypeScript**: Static typing for robustness and developer experience.
- **Vite**: Next-generation frontend tooling.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Recharts**: Composable charting library for React.
- **Lucide React**: Beautiful icons.

## 📂 Project Structure

The project follows a component-based architecture with separated types and logic:

```
src/
├── components/         # UI Components
│   ├── PriceChart/     # Main price area chart
│   ├── VolumeChart/    # Volume bar chart
│   ├── PriceHeader/    # Header with current price & status
│   ├── StatsPanel/     # Sidebar statistics & buy/sell ratio
│   └── TradeList/      # Real-time trade history list
├── hooks/              # Custom React hooks (useBinanceWebSocket)
├── types/              # Shared TypeScript definitions
└── utils/              # Helper functions (formatters)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

Build for production:
```bash
npm run build
```

## 📝 License

This project is open source and available under the MIT License.
