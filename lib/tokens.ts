import { Connection, PublicKey } from '@solana/web3.js';
import { Token, TokenBalance } from '@/types';
import { POPULAR_TOKENS, SOLANA_RPC_ENDPOINT } from '@/config/constants';

/**
 * Get token by mint address
 * @param mintAddress - Token mint address
 * @param tokenList - List of tokens to search
 * @returns Token or undefined
 */
export function getTokenByMint(
  mintAddress: string,
  tokenList: Token[] = POPULAR_TOKENS
): Token | undefined {
  return tokenList.find(
    (token) => token.address.toLowerCase() === mintAddress.toLowerCase()
  );
}

/**
 * Get token by symbol
 * @param symbol - Token symbol
 * @param tokenList - List of tokens to search
 * @returns Token or undefined
 */
export function getTokenBySymbol(
  symbol: string,
  tokenList: Token[] = POPULAR_TOKENS
): Token | undefined {
  return tokenList.find(
    (token) => token.symbol.toLowerCase() === symbol.toLowerCase()
  );
}

/**
 * Get popular tokens list
 * @returns Array of popular tokens
 */
export function getPopularTokens(): Token[] {
  return POPULAR_TOKENS;
}

/**
 * Fetch token balance for a wallet
 * @param connection - Solana connection
 * @param walletAddress - Wallet public key
 * @param tokenMint - Token mint address
 * @returns Token balance or null
 */
export async function getTokenBalance(
  connection: Connection,
  walletAddress: PublicKey,
  tokenMint: string
): Promise<TokenBalance | null> {
  try {
    // Special case for SOL (native token)
    if (tokenMint === 'So11111111111111111111111111111111111111112') {
      const balance = await connection.getBalance(walletAddress);
      return {
        mint: tokenMint,
        amount: balance.toString(),
        decimals: 9,
        uiAmount: balance / 1e9,
      };
    }

    // For SPL tokens
    const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
      walletAddress,
      { mint: new PublicKey(tokenMint) }
    );

    if (tokenAccounts.value.length === 0) {
      return {
        mint: tokenMint,
        amount: '0',
        decimals: 0,
        uiAmount: 0,
      };
    }

    const accountInfo = tokenAccounts.value[0].account.data.parsed.info;
    return {
      mint: tokenMint,
      amount: accountInfo.tokenAmount.amount,
      decimals: accountInfo.tokenAmount.decimals,
      uiAmount: accountInfo.tokenAmount.uiAmount,
    };
  } catch (error) {
    console.error('Error fetching token balance:', error);
    return null;
  }
}

/**
 * Fetch all token balances for a wallet
 * @param connection - Solana connection
 * @param walletAddress - Wallet public key
 * @returns Array of token balances
 */
export async function getAllTokenBalances(
  connection: Connection,
  walletAddress: PublicKey
): Promise<TokenBalance[]> {
  try {
    const balances: TokenBalance[] = [];

    // Get SOL balance
    const solBalance = await connection.getBalance(walletAddress);
    balances.push({
      mint: 'So11111111111111111111111111111111111111112',
      amount: solBalance.toString(),
      decimals: 9,
      uiAmount: solBalance / 1e9,
    });

    // Get all SPL token balances
    const tokenAccounts = await connection.getParsedTokenAccountsByOwner(
      walletAddress,
      { programId: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA') }
    );

    for (const account of tokenAccounts.value) {
      const accountInfo = account.account.data.parsed.info;
      if (accountInfo.tokenAmount.uiAmount > 0) {
        balances.push({
          mint: accountInfo.mint,
          amount: accountInfo.tokenAmount.amount,
          decimals: accountInfo.tokenAmount.decimals,
          uiAmount: accountInfo.tokenAmount.uiAmount,
        });
      }
    }

    return balances;
  } catch (error) {
    console.error('Error fetching all token balances:', error);
    return [];
  }
}

/**
 * Search tokens by query string
 * @param query - Search query
 * @param tokenList - List of tokens to search
 * @returns Filtered token list
 */
export function searchTokens(query: string, tokenList: Token[] = POPULAR_TOKENS): Token[] {
  if (!query) return tokenList;

  const lowerQuery = query.toLowerCase();
  return tokenList.filter(
    (token) =>
      token.symbol.toLowerCase().includes(lowerQuery) ||
      token.name.toLowerCase().includes(lowerQuery) ||
      token.address.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Create Solana connection instance
 * @returns Solana connection
 */
export function createConnection(): Connection {
  return new Connection(SOLANA_RPC_ENDPOINT, 'confirmed');
}

/**
 * Validate if token exists in the list
 * @param mintAddress - Token mint address
 * @param tokenList - List of tokens to check
 * @returns True if token exists
 */
export function isValidToken(
  mintAddress: string,
  tokenList: Token[] = POPULAR_TOKENS
): boolean {
  return tokenList.some(
    (token) => token.address.toLowerCase() === mintAddress.toLowerCase()
  );
}
