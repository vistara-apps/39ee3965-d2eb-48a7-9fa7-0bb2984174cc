# SleepSync - Base Mini App

Personalized sleep insights & social wellness on Base blockchain.

## Features

- 🎯 **Predictive Sleep Score**: AI-powered sleep quality predictions
- 🔔 **Behavioral Nudges**: Context-aware reminders for better sleep
- 🏆 **Sleep Streaks**: On-chain badges for consistent sleep goals
- 👥 **Communal Challenges**: Group sleep challenges with friends
- 📊 **Real-time Analytics**: Comprehensive sleep data visualization

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet Integration**: OnchainKit + Coinbase Wallet
- **Social**: Farcaster MiniKit
- **Styling**: Tailwind CSS with Coinbase theme
- **Language**: TypeScript

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

3. Get your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000)

## Architecture

- `/app` - Next.js App Router pages and layouts
- `/app/components` - Reusable React components
- `/app/providers.tsx` - OnchainKit provider configuration
- `/public` - Static assets and Farcaster manifest

## Base Integration

- **Chain ID**: 8453 (mainnet), 84532 (testnet)
- **RPC**: Coinbase Developer Platform Node
- **Features**: Gasless transactions via Paymaster
- **Identity**: Basenames for on-chain identity

## Farcaster Integration

- **MiniKit SDK**: Social features and notifications
- **Frames**: Interactive sleep challenges and leaderboards
- **Actions**: Share achievements, join challenges, view profiles

## License

MIT
