import { NextRequest, NextResponse } from 'next/server';
import { getSwapTransaction } from '@/lib/jupiter';

/**
 * POST /api/swap
 * Get swap transaction from Jupiter API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol,
      prioritizationFeeLamports,
    } = body;

    // Validate required parameters
    if (!quoteResponse || !userPublicKey) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    // Get swap transaction from Jupiter
    const swapTransaction = await getSwapTransaction(
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol,
      prioritizationFeeLamports
    );

    return NextResponse.json(swapTransaction);
  } catch (error: any) {
    console.error('Error in swap API:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create swap transaction' },
      { status: 500 }
    );
  }
}
