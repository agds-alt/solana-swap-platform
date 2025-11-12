'use client';

import { FC } from 'react';
import { TransactionStatus as TxStatus } from '@/types';
import { SOLSCAN_URL } from '@/config/constants';

interface TransactionStatusProps {
  status: TxStatus;
  signature?: string;
  error?: string;
  onClose: () => void;
  onRetry?: () => void;
}

export const TransactionStatus: FC<TransactionStatusProps> = ({
  status,
  signature,
  error,
  onClose,
  onRetry,
}) => {
  if (status === 'idle') {
    return null;
  }

  const isOpen = status !== 'idle';

  return (
    <div className={`modal ${isOpen ? 'modal-open' : ''}`}>
      <div className="modal-box">
        <div className="flex flex-col items-center gap-4 py-4">
          {status === 'pending' && (
            <>
              <div className="loading loading-spinner loading-lg text-primary"></div>
              <h3 className="font-bold text-xl">Transaksi Sedang Diproses</h3>
              <p className="text-center opacity-70">
                Harap tunggu sebentar, transaksi sedang dikirim ke blockchain...
              </p>
            </>
          )}

          {status === 'confirming' && (
            <>
              <div className="loading loading-spinner loading-lg text-primary"></div>
              <h3 className="font-bold text-xl">Menunggu Konfirmasi</h3>
              <p className="text-center opacity-70">
                Transaksi telah dikirim dan sedang menunggu konfirmasi dari
                jaringan Solana...
              </p>
              {signature && (
                <div className="w-full">
                  <div className="divider">Signature</div>
                  <div className="bg-base-200 p-3 rounded-lg break-all text-xs font-mono">
                    {signature}
                  </div>
                </div>
              )}
            </>
          )}

          {status === 'success' && (
            <>
              <div className="text-success">
                <svg
                  className="w-20 h-20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-success">
                Transaksi Berhasil!
              </h3>
              <p className="text-center opacity-70">
                Swap token Anda telah berhasil dilakukan.
              </p>
              {signature && (
                <div className="w-full space-y-3">
                  <div className="divider">Signature</div>
                  <div className="bg-base-200 p-3 rounded-lg break-all text-xs font-mono">
                    {signature}
                  </div>
                  <a
                    href={`${SOLSCAN_URL}/tx/${signature}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-block gap-2"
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
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Lihat di Solscan
                  </a>
                </div>
              )}
            </>
          )}

          {status === 'error' && (
            <>
              <div className="text-error">
                <svg
                  className="w-20 h-20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-error">Transaksi Gagal</h3>
              <div className="w-full">
                <div className="alert alert-error">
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
                  <span>{error || 'Terjadi kesalahan saat memproses transaksi'}</span>
                </div>
              </div>
              {onRetry && (
                <button onClick={onRetry} className="btn btn-primary gap-2">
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
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Coba Lagi
                </button>
              )}
            </>
          )}
        </div>

        {(status === 'success' || status === 'error') && (
          <div className="modal-action">
            <button onClick={onClose} className="btn btn-ghost btn-block">
              Tutup
            </button>
          </div>
        )}
      </div>
      {(status === 'success' || status === 'error') && (
        <div className="modal-backdrop" onClick={onClose}></div>
      )}
    </div>
  );
};
