'use client';

import { FC, useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { truncateAddress, copyToClipboard } from '@/lib/utils';
import { SOLSCAN_URL } from '@/config/constants';

export const WalletButton: FC = () => {
  const { publicKey, disconnect, connected } = useWallet();
  const [showDropdown, setShowDropdown] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    if (publicKey) {
      const success = await copyToClipboard(publicKey.toBase58());
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleDisconnect = () => {
    disconnect();
    setShowDropdown(false);
  };

  if (!connected) {
    return <WalletMultiButton />;
  }

  return (
    <div className="dropdown dropdown-end">
      <label
        tabIndex={0}
        className="btn btn-primary gap-2"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
        <span className="hidden sm:inline">
          {publicKey ? truncateAddress(publicKey.toBase58(), 4) : 'Unknown'}
        </span>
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
      </label>

      {showDropdown && (
        <ul
          tabIndex={0}
          className="dropdown-content z-[1] menu p-2 shadow-lg bg-base-200 rounded-box w-64 mt-2"
        >
          <li className="menu-title">
            <span>Dompet Anda</span>
          </li>
          <li>
            <div className="flex flex-col items-start py-2">
              <span className="text-xs opacity-70">Alamat:</span>
              <span className="text-sm font-mono">
                {publicKey ? truncateAddress(publicKey.toBase58(), 6) : ''}
              </span>
            </div>
          </li>
          <li>
            <button onClick={handleCopyAddress} className="gap-2">
              {copied ? (
                <>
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Tersalin!
                </>
              ) : (
                <>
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
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Salin Alamat
                </>
              )}
            </button>
          </li>
          {publicKey && (
            <li>
              <a
                href={`${SOLSCAN_URL}/account/${publicKey.toBase58()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Lihat di Solscan
              </a>
            </li>
          )}
          <div className="divider my-0"></div>
          <li>
            <button onClick={handleDisconnect} className="text-error gap-2">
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
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Putuskan Dompet
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};
