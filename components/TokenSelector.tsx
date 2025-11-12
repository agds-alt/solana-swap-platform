'use client';

import { FC, useState, useEffect } from 'react';
import { Token } from '@/types';
import { POPULAR_TOKENS } from '@/config/constants';
import { searchTokens } from '@/lib/tokens';
import { formatNumber } from '@/lib/utils';

interface TokenSelectorProps {
  selectedToken: Token | null;
  onSelectToken: (token: Token) => void;
  otherToken?: Token | null;
  label?: string;
  balances?: Record<string, number>;
}

export const TokenSelector: FC<TokenSelectorProps> = ({
  selectedToken,
  onSelectToken,
  otherToken,
  label = 'Pilih Token',
  balances = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTokens, setFilteredTokens] = useState<Token[]>(POPULAR_TOKENS);

  useEffect(() => {
    const results = searchTokens(searchQuery, POPULAR_TOKENS);
    setFilteredTokens(results);
  }, [searchQuery]);

  const handleSelectToken = (token: Token) => {
    onSelectToken(token);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <button
        onClick={handleOpenModal}
        className="btn btn-ghost gap-2 h-auto py-2"
      >
        {selectedToken ? (
          <>
            {selectedToken.logoURI && (
              <img
                src={selectedToken.logoURI}
                alt={selectedToken.symbol}
                className="token-logo"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <div className="flex flex-col items-start">
              <span className="font-bold text-lg">{selectedToken.symbol}</span>
              <span className="text-xs opacity-70">{selectedToken.name}</span>
            </div>
          </>
        ) : (
          <span>{label}</span>
        )}
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="modal modal-open">
          <div className="modal-box max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">{label}</h3>
              <button
                onClick={handleCloseModal}
                className="btn btn-sm btn-circle btn-ghost"
              >
                ✕
              </button>
            </div>

            <div className="form-control mb-4">
              <input
                type="text"
                placeholder="Cari token..."
                className="input input-bordered w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </div>

            <div className="divider my-2">Token Populer</div>

            <div className="overflow-y-auto max-h-96">
              {filteredTokens.length === 0 ? (
                <div className="text-center py-8 opacity-70">
                  Token tidak ditemukan
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredTokens.map((token) => {
                    const isDisabled =
                      otherToken && token.address === otherToken.address;
                    const balance = balances[token.address] || 0;

                    return (
                      <button
                        key={token.address}
                        onClick={() => !isDisabled && handleSelectToken(token)}
                        disabled={isDisabled}
                        className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-base-200 transition-colors ${
                          isDisabled ? 'opacity-50 cursor-not-allowed' : ''
                        } ${
                          selectedToken?.address === token.address
                            ? 'bg-primary/20 border border-primary'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {token.logoURI && (
                            <img
                              src={token.logoURI}
                              alt={token.symbol}
                              className="token-logo"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display =
                                  'none';
                              }}
                            />
                          )}
                          <div className="flex flex-col items-start">
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{token.symbol}</span>
                              {token.verified && (
                                <svg
                                  className="w-4 h-4 text-primary"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              )}
                            </div>
                            <span className="text-xs opacity-70">
                              {token.name}
                            </span>
                          </div>
                        </div>
                        {balance > 0 && (
                          <div className="text-right">
                            <div className="font-medium">
                              {formatNumber(balance, 6)}
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="modal-backdrop" onClick={handleCloseModal}></div>
        </div>
      )}
    </>
  );
};
