import axios from 'axios';
import { QuoteResponse, SwapRequest } from '@/types';
import { JUPITER_API_URL } from '@/config/constants';

/**
 * Fetch quote from Jupiter API
 * @param inputMint - Input token mint address
 * @param outputMint - Output token mint address
 * @param amount - Input amount in raw token units
 * @param slippageBps - Slippage tolerance in basis points (e.g., 100 = 1%)
 * @returns Quote response
 */
export async function getQuote(
  inputMint: string,
  outputMint: string,
  amount: string,
  slippageBps: number = 100
): Promise<QuoteResponse> {
  try {
    const response = await axios.get(`${JUPITER_API_URL}/v6/quote`, {
      params: {
        inputMint,
        outputMint,
        amount,
        slippageBps,
        onlyDirectRoutes: false,
        asLegacyTransaction: false,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching quote from Jupiter:', error);
    throw new Error('Failed to fetch quote. Please try again.');
  }
}

/**
 * Get swap transaction from Jupiter API
 * @param quoteResponse - Quote response from getQuote
 * @param userPublicKey - User's wallet public key
 * @param wrapAndUnwrapSol - Whether to wrap/unwrap SOL (default: true)
 * @param prioritizationFeeLamports - Priority fee in lamports (optional)
 * @returns Serialized transaction
 */
export async function getSwapTransaction(
  quoteResponse: QuoteResponse,
  userPublicKey: string,
  wrapAndUnwrapSol: boolean = true,
  prioritizationFeeLamports?: number
): Promise<{ swapTransaction: string }> {
  try {
    const swapRequest: any = {
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol,
    };

    if (prioritizationFeeLamports) {
      swapRequest.prioritizationFeeLamports = prioritizationFeeLamports;
    }

    const response = await axios.post(`${JUPITER_API_URL}/v6/swap`, swapRequest);

    return response.data;
  } catch (error) {
    console.error('Error getting swap transaction from Jupiter:', error);
    throw new Error('Failed to create swap transaction. Please try again.');
  }
}

/**
 * Fetch token list from Jupiter
 * @returns Array of token information
 */
export async function getJupiterTokenList(): Promise<any[]> {
  try {
    const response = await axios.get(`${JUPITER_API_URL}/v6/tokens`);
    return response.data;
  } catch (error) {
    console.error('Error fetching token list from Jupiter:', error);
    return [];
  }
}

/**
 * Calculate price impact from quote
 * @param quote - Quote response
 * @returns Price impact as a decimal (e.g., 0.05 for 5%)
 */
export function calculatePriceImpact(quote: QuoteResponse): number {
  try {
    const priceImpact = parseFloat(quote.priceImpactPct);
    return Math.abs(priceImpact);
  } catch {
    return 0;
  }
}

/**
 * Calculate minimum amount out based on slippage
 * @param outputAmount - Expected output amount
 * @param slippageBps - Slippage in basis points
 * @returns Minimum amount considering slippage
 */
export function calculateMinimumAmountOut(
  outputAmount: string,
  slippageBps: number
): string {
  const amount = parseFloat(outputAmount);
  const slippageMultiplier = 1 - slippageBps / 10000;
  return Math.floor(amount * slippageMultiplier).toString();
}

/**
 * Format route plan to human-readable string
 * @param quote - Quote response
 * @returns Formatted route description
 */
export function formatRoutePlan(quote: QuoteResponse): string {
  if (!quote.routePlan || quote.routePlan.length === 0) {
    return 'Direct swap';
  }

  const routes = quote.routePlan.map((plan) => {
    const label = plan.swapInfo.label || 'Unknown DEX';
    const percent = plan.percent;
    return `${label} (${percent}%)`;
  });

  return routes.join(' → ');
}

/**
 * Get price per token
 * @param quote - Quote response
 * @param inputDecimals - Input token decimals
 * @param outputDecimals - Output token decimals
 * @returns Price per input token
 */
export function getPricePerToken(
  quote: QuoteResponse,
  inputDecimals: number,
  outputDecimals: number
): number {
  const inputAmount = parseFloat(quote.inAmount) / Math.pow(10, inputDecimals);
  const outputAmount = parseFloat(quote.outAmount) / Math.pow(10, outputDecimals);

  if (inputAmount === 0) return 0;
  return outputAmount / inputAmount;
}

/**
 * Estimate transaction fee in SOL
 * @param quote - Quote response
 * @returns Estimated fee in SOL
 */
export function estimateTransactionFee(quote: QuoteResponse): number {
  // Base transaction fee is typically 0.000005 SOL
  // Additional fees depend on the number of accounts and route complexity
  const baseFee = 0.000005;
  const routeComplexity = quote.routePlan.length;
  const additionalFee = routeComplexity * 0.000002;

  return baseFee + additionalFee;
}
