import { NextRequest, NextResponse } from 'next/server';
import { getQuote } from '@/lib/jupiter';

/**
 * POST /api/quote
 * Fetch quote from Jupiter API
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { inputMint, outputMint, amount, slippageBps } = body;

    // Validate required parameters
    if (!inputMint || !outputMint || !amount) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    // Fetch quote from Jupiter
    const quote = await getQuote(
      inputMint,
      outputMint,
      amount,
      slippageBps || 100
    );

    return NextResponse.json(quote);
  } catch (error: any) {
    console.error('Error in quote API:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch quote' },
      { status: 500 }
    );
  }
}
