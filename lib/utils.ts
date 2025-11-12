/**
 * Utility functions for the Solana Swap Platform
 */

/**
 * Truncate a Solana address for display
 * @param address - Full address
 * @param chars - Number of characters to show on each end
 * @returns Truncated address (e.g., "abc...xyz")
 */
export function truncateAddress(address: string, chars: number = 4): string {
  if (!address) return '';
  if (address.length <= chars * 2) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Format a number with specified decimal places
 * @param num - Number to format
 * @param decimals - Number of decimal places
 * @returns Formatted number string
 */
export function formatNumber(num: number | string, decimals: number = 2): string {
  const number = typeof num === 'string' ? parseFloat(num) : num;
  if (isNaN(number)) return '0';

  // For very small numbers, use scientific notation
  if (number > 0 && number < 0.000001) {
    return number.toExponential(decimals);
  }

  // For large numbers, use compact notation
  if (number >= 1000000) {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: decimals,
    }).format(number);
  }

  // For normal numbers, use standard formatting
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(number);
}

/**
 * Format token amount with proper decimals
 * @param amount - Raw token amount (as string or number)
 * @param decimals - Token decimals
 * @returns Human-readable amount
 */
export function formatTokenAmount(amount: string | number, decimals: number): number {
  const amountStr = typeof amount === 'number' ? amount.toString() : amount;
  return parseFloat(amountStr) / Math.pow(10, decimals);
}

/**
 * Convert human-readable amount to raw token amount
 * @param amount - Human-readable amount
 * @param decimals - Token decimals
 * @returns Raw token amount as string
 */
export function toRawAmount(amount: string | number, decimals: number): string {
  const amountNum = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(amountNum)) return '0';
  return Math.floor(amountNum * Math.pow(10, decimals)).toString();
}

/**
 * Sleep for specified milliseconds
 * @param ms - Milliseconds to sleep
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Format percentage value
 * @param value - Percentage value (e.g., 0.05 for 5%)
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number | string, decimals: number = 2): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '0%';
  return `${(num * 100).toFixed(decimals)}%`;
}

/**
 * Parse error message from various error types
 * @param error - Error object
 * @returns User-friendly error message
 */
export function parseError(error: any): string {
  if (typeof error === 'string') return error;

  if (error?.message) {
    // Handle specific error types
    if (error.message.includes('User rejected')) {
      return 'Transaksi dibatalkan oleh pengguna';
    }
    if (error.message.includes('insufficient')) {
      return 'Saldo tidak cukup';
    }
    if (error.message.includes('slippage')) {
      return 'Slippage terlalu tinggi, coba tingkatkan toleransi slippage';
    }
    return error.message;
  }

  return 'Terjadi kesalahan, silakan coba lagi';
}

/**
 * Check if a string is a valid Solana address
 * @param address - Address to validate
 * @returns True if valid
 */
export function isValidSolanaAddress(address: string): boolean {
  try {
    // Solana addresses are base58 encoded and 32-44 characters long
    return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address);
  } catch {
    return false;
  }
}

/**
 * Debounce function
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Calculate price impact color based on percentage
 * @param priceImpact - Price impact percentage (e.g., 0.05 for 5%)
 * @returns CSS color class
 */
export function getPriceImpactColor(priceImpact: number): string {
  const impactPercent = Math.abs(priceImpact * 100);

  if (impactPercent < 1) return 'text-success';
  if (impactPercent < 3) return 'text-warning';
  return 'text-error';
}

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns Promise that resolves when copied
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
}
