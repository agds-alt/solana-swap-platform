'use client';

import { FC } from 'react';
import { QuoteResponse, Token } from '@/types';
import { formatNumber, formatPercentage, getPriceImpactColor } from '@/lib/utils';
import { formatTokenAmount } from '@/lib/utils';
import { getPricePerToken, formatRoutePlan } from '@/lib/jupiter';

interface PriceDisplayProps {
  quote: QuoteResponse | null;
  inputToken: Token | null;
  outputToken: Token | null;
  slippageBps: number;
}

export const PriceDisplay: FC<PriceDisplayProps> = ({
  quote,
  inputToken,
  outputToken,
  slippageBps,
}) => {
  if (!quote || !inputToken || !outputToken) {
    return null;
  }

  const priceImpact = parseFloat(quote.priceImpactPct);
  const priceImpactColor = getPriceImpactColor(Math.abs(priceImpact));
  const outputAmount = formatTokenAmount(quote.outAmount, outputToken.decimals);
  const minimumReceived = formatTokenAmount(
    quote.otherAmountThreshold,
    outputToken.decimals
  );
  const pricePerToken = getPricePerToken(
    quote,
    inputToken.decimals,
    outputToken.decimals
  );
  const route = formatRoutePlan(quote);

  return (
    <div className="card bg-base-200 p-4 space-y-3">
      <div className="flex justify-between items-center text-sm">
        <span className="opacity-70">Harga</span>
        <span className="font-medium">
          1 {inputToken.symbol} ≈ {formatNumber(pricePerToken, 6)}{' '}
          {outputToken.symbol}
        </span>
      </div>

      <div className="divider my-0"></div>

      <div className="flex justify-between items-center text-sm">
        <span className="opacity-70">Minimum Diterima</span>
        <span className="font-medium">
          {formatNumber(minimumReceived, 6)} {outputToken.symbol}
        </span>
      </div>

      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-1">
          <span className="opacity-70">Dampak Harga</span>
          <div className="tooltip" data-tip="Persentase perubahan harga karena ukuran transaksi">
            <svg
              className="w-4 h-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <span className={`font-medium ${priceImpactColor}`}>
          {formatPercentage(Math.abs(priceImpact), 2)}
        </span>
      </div>

      <div className="flex justify-between items-center text-sm">
        <span className="opacity-70">Toleransi Slippage</span>
        <span className="font-medium">{slippageBps / 100}%</span>
      </div>

      {quote.routePlan && quote.routePlan.length > 0 && (
        <>
          <div className="divider my-0"></div>
          <div className="flex flex-col gap-1 text-sm">
            <span className="opacity-70">Rute</span>
            <div className="flex items-center gap-2 flex-wrap">
              {quote.routePlan.map((plan, index) => (
                <div key={index} className="flex items-center gap-1">
                  <span className="badge badge-sm badge-primary">
                    {plan.swapInfo.label || 'DEX'}
                  </span>
                  {index < quote.routePlan.length - 1 && (
                    <svg
                      className="w-3 h-3 opacity-50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {quote.timeTaken && (
        <div className="flex justify-between items-center text-xs opacity-50">
          <span>Waktu Quote</span>
          <span>{quote.timeTaken}ms</span>
        </div>
      )}
    </div>
  );
};
