# SolanaSwap - DEX Aggregator Platform

![Solana](https://img.shields.io/badge/Solana-Mainnet-9945FF?style=for-the-badge&logo=solana)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)

**Platform swap token Solana yang user-friendly dengan Jupiter API integration**. Target: MVP functional dalam 4 minggu. Platform mobile-first, support Bahasa Indonesia, dan 100% deployable di Vercel free tier.

## Features

- ✅ **Multi-Wallet Support** - Phantom, Solflare, Backpack
- ✅ **Real-time Quotes** - Jupiter Aggregator integration
- ✅ **Optimal Routing** - Best price discovery across multiple DEXs
- ✅ **Mobile-First Design** - Responsive and optimized for all devices
- ✅ **Indonesian Language** - Built for Indonesian DeFi community
- ✅ **Low Fees** - Solana's ultra-low transaction costs
- ✅ **Non-Custodial** - Your keys, your crypto

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + DaisyUI
- **Blockchain**:
  - @solana/web3.js
  - @solana/wallet-adapter-react
  - @solana/wallet-adapter-react-ui
  - @solana/wallet-adapter-wallets
- **API**: Jupiter Aggregator API (lite-api.jup.ag)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- A Solana wallet (Phantom, Solflare, or Backpack)
- Basic knowledge of React and TypeScript

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-username/solana-swap-platform.git
cd solana-swap-platform
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
NEXT_PUBLIC_SOLANA_RPC_ENDPOINT=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta
NEXT_PUBLIC_JUPITER_API_URL=https://lite-api.jup.ag
```

For better performance, consider using a custom RPC endpoint from:
- [Helius](https://helius.dev/)
- [QuickNode](https://quicknode.com/)
- [Alchemy](https://alchemy.com/)

4. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
solana-swap/
├── app/
│   ├── layout.tsx          # Root layout with wallet provider
│   ├── page.tsx            # Home page with swap interface
│   ├── globals.css         # Global styles
│   └── api/
│       ├── quote/
│       │   └── route.ts    # Quote API endpoint
│       └── swap/
│           └── route.ts    # Swap API endpoint
├── components/
│   ├── WalletProvider.tsx  # Solana wallet provider
│   ├── WalletButton.tsx    # Wallet connection button
│   ├── TokenSelector.tsx   # Token selection modal
│   ├── SwapInterface.tsx   # Main swap component
│   ├── TransactionStatus.tsx # Transaction status modal
│   └── PriceDisplay.tsx    # Price and route information
├── lib/
│   ├── jupiter.ts          # Jupiter API integration
│   ├── tokens.ts           # Token utilities
│   └── utils.ts            # Helper functions
├── types/
│   └── index.ts            # TypeScript type definitions
├── config/
│   └── constants.ts        # App constants and configuration
└── public/
    └── tokens/             # Token logos
```

## Usage

### Swapping Tokens

1. **Connect Your Wallet**
   - Click "Hubungkan Dompet" button
   - Select your wallet (Phantom, Solflare, etc.)
   - Approve the connection

2. **Select Tokens**
   - Choose input token (token you want to swap from)
   - Choose output token (token you want to receive)

3. **Enter Amount**
   - Type the amount you want to swap
   - The output amount will be calculated automatically

4. **Review Details**
   - Check the price impact
   - Review minimum received amount
   - Adjust slippage tolerance if needed

5. **Execute Swap**
   - Click "Tukar" button
   - Approve the transaction in your wallet
   - Wait for confirmation

### Adjusting Slippage

1. Click the settings icon ⚙️
2. Select a preset slippage (0.5%, 1%, 2%)
3. Or enter a custom slippage percentage

## Deployment

### Deploy to Vercel

1. **Push to GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Set Environment Variables in Vercel**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

The app will be automatically deployed on every push to the main branch.

## API Routes

### POST /api/quote

Fetch a quote for token swap.

**Request:**
```json
{
  "inputMint": "So11111111111111111111111111111111111111112",
  "outputMint": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  "amount": "1000000000",
  "slippageBps": 100
}
```

**Response:**
```json
{
  "inputMint": "So11111111111111111111111111111111111111112",
  "inAmount": "1000000000",
  "outputMint": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  "outAmount": "150000000",
  "priceImpactPct": "0.01",
  "routePlan": [...],
  ...
}
```

### POST /api/swap

Get a serialized swap transaction.

**Request:**
```json
{
  "quoteResponse": {...},
  "userPublicKey": "YourWalletPublicKey..."
}
```

**Response:**
```json
{
  "swapTransaction": "base64EncodedTransaction..."
}
```

## Development

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Build

```bash
npm run build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Troubleshooting

### Transaction Fails

- Check your wallet balance
- Increase slippage tolerance
- Try a smaller amount
- Ensure you have enough SOL for transaction fees

### Wallet Connection Issues

- Make sure your wallet extension is installed and unlocked
- Try refreshing the page
- Clear browser cache and cookies
- Try a different wallet

### Quote Not Loading

- Check your internet connection
- Verify RPC endpoint is working
- Try again after a few seconds

## Roadmap

- [x] Basic swap functionality
- [x] Multi-wallet support
- [x] Real-time quotes
- [x] Transaction status tracking
- [ ] Transaction history
- [ ] Portfolio tracker
- [ ] Price charts
- [ ] Price alerts
- [ ] Limit orders
- [ ] Multi-language support (full)
- [ ] Analytics dashboard

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Jupiter Aggregator](https://jup.ag/) - DEX aggregation
- [Solana](https://solana.com/) - Blockchain platform
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [DaisyUI](https://daisyui.com/) - Component library

## Support

For support, email support@solanaswap.io or join our [Telegram community](https://t.me/solanaswap).

---

**Made with ❤️ for the Indonesian DeFi Community** 🇮🇩
