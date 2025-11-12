import { Token, SlippageOption, UIText } from '@/types';

/**
 * Solana RPC endpoint
 */
export const SOLANA_RPC_ENDPOINT =
  process.env.NEXT_PUBLIC_SOLANA_RPC_ENDPOINT || 'https://api.mainnet-beta.solana.com';

/**
 * Jupiter API URL
 */
export const JUPITER_API_URL =
  process.env.NEXT_PUBLIC_JUPITER_API_URL || 'https://lite-api.jup.ag';

/**
 * Solscan URL for transaction explorer
 */
export const SOLSCAN_URL = 'https://solscan.io';

/**
 * Popular tokens on Solana
 */
export const POPULAR_TOKENS: Token[] = [
  {
    address: 'So11111111111111111111111111111111111111112',
    symbol: 'SOL',
    name: 'Solana',
    decimals: 9,
    logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png',
    verified: true,
    tags: ['wrapped-solana'],
  },
  {
    address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/logo.png',
    verified: true,
    tags: ['stablecoin'],
  },
  {
    address: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
    symbol: 'USDT',
    name: 'USDT',
    decimals: 6,
    logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB/logo.svg',
    verified: true,
    tags: ['stablecoin'],
  },
  {
    address: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
    symbol: 'BONK',
    name: 'Bonk',
    decimals: 5,
    logoURI: 'https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I',
    verified: true,
    tags: ['meme'],
  },
  {
    address: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
    symbol: 'JUP',
    name: 'Jupiter',
    decimals: 6,
    logoURI: 'https://static.jup.ag/jup/icon.png',
    verified: true,
  },
  {
    address: 'mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So',
    symbol: 'mSOL',
    name: 'Marinade staked SOL',
    decimals: 9,
    logoURI: 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So/logo.png',
    verified: true,
    tags: ['stake-pool'],
  },
];

/**
 * Default slippage options (in basis points)
 */
export const SLIPPAGE_OPTIONS: SlippageOption[] = [
  { label: '0.5%', value: 50 },
  { label: '1%', value: 100 },
  { label: '2%', value: 200 },
  { label: 'Custom', value: 0 },
];

/**
 * Default slippage in basis points (1% = 100 bps)
 */
export const DEFAULT_SLIPPAGE_BPS = 100;

/**
 * Quote refresh interval in milliseconds
 */
export const QUOTE_REFRESH_INTERVAL = 5000;

/**
 * Debounce delay for input changes in milliseconds
 */
export const INPUT_DEBOUNCE_DELAY = 300;

/**
 * Maximum number of retry attempts for transactions
 */
export const MAX_RETRY_ATTEMPTS = 3;

/**
 * Transaction confirmation timeout in milliseconds
 */
export const TRANSACTION_TIMEOUT = 60000;

/**
 * UI text translations - Indonesian (default)
 */
export const UI_TEXT_ID: UIText = {
  connectWallet: 'Hubungkan Dompet',
  disconnect: 'Putuskan',
  walletConnected: 'Dompet Terhubung',
  selectToken: 'Pilih Token',
  enterAmount: 'Masukkan Jumlah',
  swap: 'Tukar',
  swapping: 'Menukar...',
  insufficientBalance: 'Saldo Tidak Cukup',
  priceImpact: 'Dampak Harga',
  minimumReceived: 'Minimum Diterima',
  slippageTolerance: 'Toleransi Slippage',
  transactionPending: 'Transaksi sedang diproses...',
  transactionSuccess: 'Transaksi Berhasil!',
  transactionError: 'Transaksi Gagal',
  viewOnSolscan: 'Lihat di Solscan',
  retry: 'Coba Lagi',
};

/**
 * UI text translations - English
 */
export const UI_TEXT_EN: UIText = {
  connectWallet: 'Connect Wallet',
  disconnect: 'Disconnect',
  walletConnected: 'Wallet Connected',
  selectToken: 'Select Token',
  enterAmount: 'Enter Amount',
  swap: 'Swap',
  swapping: 'Swapping...',
  insufficientBalance: 'Insufficient Balance',
  priceImpact: 'Price Impact',
  minimumReceived: 'Minimum Received',
  slippageTolerance: 'Slippage Tolerance',
  transactionPending: 'Transaction pending...',
  transactionSuccess: 'Transaction Successful!',
  transactionError: 'Transaction Failed',
  viewOnSolscan: 'View on Solscan',
  retry: 'Retry',
};

/**
 * Get UI text by language
 */
export const getUIText = (language: 'en' | 'id' = 'id'): UIText => {
  return language === 'en' ? UI_TEXT_EN : UI_TEXT_ID;
};
