import { PublicKey } from '@solana/web3.js';

/**
 * Token information interface
 */
export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
  tags?: string[];
  verified?: boolean;
}

/**
 * Jupiter quote response interface
 */
export interface QuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  otherAmountThreshold: string;
  swapMode: string;
  slippageBps: number;
  priceImpactPct: string;
  routePlan: RoutePlan[];
  contextSlot?: number;
  timeTaken?: number;
}

/**
 * Route plan for Jupiter swap
 */
export interface RoutePlan {
  swapInfo: SwapInfo;
  percent: number;
}

/**
 * Swap information
 */
export interface SwapInfo {
  ammKey: string;
  label?: string;
  inputMint: string;
  outputMint: string;
  inAmount: string;
  outAmount: string;
  feeAmount: string;
  feeMint: string;
}

/**
 * Swap transaction request
 */
export interface SwapRequest {
  quoteResponse: QuoteResponse;
  userPublicKey: string;
  wrapAndUnwrapSol?: boolean;
  feeAccount?: string;
  prioritizationFeeLamports?: number;
}

/**
 * Transaction status types
 */
export type TransactionStatus = 'idle' | 'pending' | 'confirming' | 'success' | 'error';

/**
 * Transaction state interface
 */
export interface TransactionState {
  status: TransactionStatus;
  signature?: string;
  error?: string;
}

/**
 * Slippage option
 */
export interface SlippageOption {
  label: string;
  value: number; // in basis points (bps)
}

/**
 * Token balance interface
 */
export interface TokenBalance {
  mint: string;
  amount: string;
  decimals: number;
  uiAmount: number;
}

/**
 * Swap form state
 */
export interface SwapFormState {
  inputToken: Token | null;
  outputToken: Token | null;
  inputAmount: string;
  outputAmount: string;
  slippage: number;
  isLoading: boolean;
  quote: QuoteResponse | null;
  priceImpact: number;
}

/**
 * Language options
 */
export type Language = 'en' | 'id';

/**
 * UI Text translations
 */
export interface UIText {
  connectWallet: string;
  disconnect: string;
  walletConnected: string;
  selectToken: string;
  enterAmount: string;
  swap: string;
  swapping: string;
  insufficientBalance: string;
  priceImpact: string;
  minimumReceived: string;
  slippageTolerance: string;
  transactionPending: string;
  transactionSuccess: string;
  transactionError: string;
  viewOnSolscan: string;
  retry: string;
}
