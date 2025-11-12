'use client';

import { FC, useState, useEffect, useCallback } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { Transaction, VersionedTransaction } from '@solana/web3.js';
import { Token, QuoteResponse, TransactionStatus as TxStatus } from '@/types';
import { TokenSelector } from './TokenSelector';
import { PriceDisplay } from './PriceDisplay';
import { TransactionStatus } from './TransactionStatus';
import { WalletButton } from './WalletButton';
import {
  POPULAR_TOKENS,
  DEFAULT_SLIPPAGE_BPS,
  SLIPPAGE_OPTIONS,
  INPUT_DEBOUNCE_DELAY,
} from '@/config/constants';
import { getQuote, getSwapTransaction } from '@/lib/jupiter';
import { getTokenBalance } from '@/lib/tokens';
import { toRawAmount, formatNumber, debounce, parseError } from '@/lib/utils';
import bs58 from 'bs58';

export const SwapInterface: FC = () => {
  const { publicKey, sendTransaction, connected } = useWallet();
  const { connection } = useConnection();

  // Token selection state
  const [inputToken, setInputToken] = useState<Token | null>(POPULAR_TOKENS[0]); // SOL
  const [outputToken, setOutputToken] = useState<Token | null>(POPULAR_TOKENS[1]); // USDC

  // Amount state
  const [inputAmount, setInputAmount] = useState<string>('');
  const [outputAmount, setOutputAmount] = useState<string>('');

  // Quote state
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [isLoadingQuote, setIsLoadingQuote] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  // Transaction state
  const [txStatus, setTxStatus] = useState<TxStatus>('idle');
  const [txSignature, setTxSignature] = useState<string | undefined>();
  const [txError, setTxError] = useState<string | undefined>();

  // Slippage state
  const [slippageBps, setSlippageBps] = useState(DEFAULT_SLIPPAGE_BPS);
  const [showSlippageSettings, setShowSlippageSettings] = useState(false);
  const [customSlippage, setCustomSlippage] = useState('');

  // Balance state
  const [balances, setBalances] = useState<Record<string, number>>({});
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);

  // Fetch token balances
  const fetchBalances = useCallback(async () => {
    if (!publicKey || !connected) return;

    setIsLoadingBalance(true);
    try {
      const newBalances: Record<string, number> = {};

      for (const token of POPULAR_TOKENS) {
        const balance = await getTokenBalance(connection, publicKey, token.address);
        if (balance) {
          newBalances[token.address] = balance.uiAmount;
        }
      }

      setBalances(newBalances);
    } catch (error) {
      console.error('Error fetching balances:', error);
    } finally {
      setIsLoadingBalance(false);
    }
  }, [publicKey, connected, connection]);

  // Fetch balances on wallet connect
  useEffect(() => {
    fetchBalances();
  }, [fetchBalances]);

  // Fetch quote function
  const fetchQuote = async (amount: string) => {
    if (
      !amount ||
      parseFloat(amount) <= 0 ||
      !inputToken ||
      !outputToken
    ) {
      setQuote(null);
      setOutputAmount('');
      return;
    }

    setIsLoadingQuote(true);
    setQuoteError(null);

    try {
      const rawAmount = toRawAmount(amount, inputToken.decimals);
      const quoteResponse = await getQuote(
        inputToken.address,
        outputToken.address,
        rawAmount,
        slippageBps
      );

      setQuote(quoteResponse);

      // Calculate output amount
      const outAmount =
        parseFloat(quoteResponse.outAmount) /
        Math.pow(10, outputToken.decimals);
      setOutputAmount(outAmount.toString());
    } catch (error) {
      console.error('Error fetching quote:', error);
      setQuoteError('Gagal mendapatkan quote. Silakan coba lagi.');
      setQuote(null);
      setOutputAmount('');
    } finally {
      setIsLoadingQuote(false);
    }
  };

  // Debounced quote fetching
  const debouncedFetchQuote = useCallback(
    debounce((amount: string) => fetchQuote(amount), INPUT_DEBOUNCE_DELAY),
    [inputToken, outputToken, slippageBps]
  );

  // Handle input amount change
  const handleInputAmountChange = (value: string) => {
    // Only allow numbers and decimal point
    if (value && !/^\d*\.?\d*$/.test(value)) return;

    setInputAmount(value);
    debouncedFetchQuote(value);
  };

  // Swap token positions
  const handleSwapTokens = () => {
    setInputToken(outputToken);
    setOutputToken(inputToken);
    setInputAmount(outputAmount);
    setOutputAmount('');
    setQuote(null);
  };

  // Handle swap execution
  const handleSwap = async () => {
    if (!publicKey || !connected || !quote || !inputToken || !outputToken) {
      return;
    }

    setTxStatus('pending');
    setTxError(undefined);
    setTxSignature(undefined);

    try {
      // Get swap transaction
      const { swapTransaction } = await getSwapTransaction(
        quote,
        publicKey.toBase58()
      );

      // Deserialize transaction
      const swapTransactionBuf = Buffer.from(swapTransaction, 'base64');
      const transaction = VersionedTransaction.deserialize(swapTransactionBuf);

      setTxStatus('confirming');

      // Send transaction
      const signature = await sendTransaction(transaction, connection, {
        skipPreflight: false,
        maxRetries: 3,
      });

      setTxSignature(signature);

      // Wait for confirmation
      const confirmation = await connection.confirmTransaction(
        signature,
        'confirmed'
      );

      if (confirmation.value.err) {
        throw new Error('Transaction failed');
      }

      setTxStatus('success');

      // Refresh balances
      fetchBalances();

      // Reset form
      setTimeout(() => {
        setInputAmount('');
        setOutputAmount('');
        setQuote(null);
      }, 2000);
    } catch (error: any) {
      console.error('Swap error:', error);
      setTxStatus('error');
      setTxError(parseError(error));
    }
  };

  // Handle retry transaction
  const handleRetry = () => {
    setTxStatus('idle');
    setTxError(undefined);
    setTxSignature(undefined);
    handleSwap();
  };

  // Handle close transaction modal
  const handleCloseTxModal = () => {
    setTxStatus('idle');
    setTxError(undefined);
    setTxSignature(undefined);
  };

  // Check if user has sufficient balance
  const hasSufficientBalance = () => {
    if (!inputToken || !inputAmount) return true;
    const balance = balances[inputToken.address] || 0;
    return balance >= parseFloat(inputAmount);
  };

  // Get swap button text
  const getSwapButtonText = () => {
    if (!connected) return 'Hubungkan Dompet';
    if (!inputAmount || parseFloat(inputAmount) <= 0) return 'Masukkan Jumlah';
    if (!inputToken || !outputToken) return 'Pilih Token';
    if (!hasSufficientBalance()) return 'Saldo Tidak Cukup';
    if (isLoadingQuote) return 'Memuat Quote...';
    if (quoteError) return 'Quote Gagal';
    if (!quote) return 'Masukkan Jumlah';
    return 'Tukar';
  };

  const isSwapDisabled =
    !connected ||
    !inputAmount ||
    parseFloat(inputAmount) <= 0 ||
    !inputToken ||
    !outputToken ||
    !quote ||
    isLoadingQuote ||
    !hasSufficientBalance();

  return (
    <div className="max-w-lg mx-auto">
      <div className="card bg-base-200 shadow-xl card-hover">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title text-2xl gradient-text">Swap Token</h2>
            <button
              onClick={() => setShowSlippageSettings(!showSlippageSettings)}
              className="btn btn-ghost btn-sm btn-circle"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>

          {/* Slippage Settings */}
          {showSlippageSettings && (
            <div className="alert alert-info mb-4">
              <div className="w-full">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Toleransi Slippage</span>
                  <span className="text-sm">{slippageBps / 100}%</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {SLIPPAGE_OPTIONS.map((option) => (
                    <button
                      key={option.label}
                      onClick={() => {
                        if (option.value > 0) {
                          setSlippageBps(option.value);
                          setCustomSlippage('');
                        }
                      }}
                      className={`btn btn-sm ${
                        slippageBps === option.value && option.value > 0
                          ? 'btn-primary'
                          : 'btn-ghost'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Custom %"
                  className="input input-sm input-bordered w-full mt-2"
                  value={customSlippage}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value && !/^\d*\.?\d*$/.test(value)) return;
                    setCustomSlippage(value);
                    if (value) {
                      setSlippageBps(parseFloat(value) * 100);
                    }
                  }}
                />
              </div>
            </div>
          )}

          {/* Input Token Section */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Dari</span>
              {inputToken && (
                <span className="label-text-alt">
                  Saldo: {formatNumber(balances[inputToken.address] || 0, 6)}
                </span>
              )}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="0.0"
                className="input input-bordered flex-1 text-2xl font-bold"
                value={inputAmount}
                onChange={(e) => handleInputAmountChange(e.target.value)}
              />
              <TokenSelector
                selectedToken={inputToken}
                onSelectToken={setInputToken}
                otherToken={outputToken}
                label="Pilih Token"
                balances={balances}
              />
            </div>
          </div>

          {/* Swap Direction Button */}
          <div className="flex justify-center -my-2 z-10">
            <button
              onClick={handleSwapTokens}
              className="btn btn-circle btn-primary"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </button>
          </div>

          {/* Output Token Section */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Ke</span>
              {outputToken && (
                <span className="label-text-alt">
                  Saldo: {formatNumber(balances[outputToken.address] || 0, 6)}
                </span>
              )}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="0.0"
                className="input input-bordered flex-1 text-2xl font-bold"
                value={
                  isLoadingQuote
                    ? 'Memuat...'
                    : outputAmount
                    ? formatNumber(parseFloat(outputAmount), 6)
                    : '0.0'
                }
                disabled
              />
              <TokenSelector
                selectedToken={outputToken}
                onSelectToken={setOutputToken}
                otherToken={inputToken}
                label="Pilih Token"
                balances={balances}
              />
            </div>
          </div>

          {/* Price Display */}
          {quote && (
            <div className="mt-4">
              <PriceDisplay
                quote={quote}
                inputToken={inputToken}
                outputToken={outputToken}
                slippageBps={slippageBps}
              />
            </div>
          )}

          {/* Error Display */}
          {quoteError && (
            <div className="alert alert-error mt-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="stroke-current shrink-0 h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{quoteError}</span>
            </div>
          )}

          {/* Swap Button */}
          <div className="card-actions mt-4">
            {connected ? (
              <button
                onClick={handleSwap}
                disabled={isSwapDisabled}
                className="btn btn-primary btn-block btn-lg"
              >
                {getSwapButtonText()}
              </button>
            ) : (
              <WalletButton />
            )}
          </div>
        </div>
      </div>

      {/* Transaction Status Modal */}
      <TransactionStatus
        status={txStatus}
        signature={txSignature}
        error={txError}
        onClose={handleCloseTxModal}
        onRetry={handleRetry}
      />
    </div>
  );
};
