import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { WalletProvider } from '@/components/WalletProvider';
import { WalletButton } from '@/components/WalletButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SolanaSwap - DEX Aggregator',
  description: 'Swap tokens on Solana with the best rates using Jupiter aggregator',
  keywords: ['Solana', 'DEX', 'Swap', 'Jupiter', 'Cryptocurrency', 'DeFi'],
  authors: [{ name: 'SolanaSwap Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-theme="dark">
      <body className={inter.className}>
        <WalletProvider>
          <div className="min-h-screen bg-base-100">
            <header className="navbar bg-base-200 shadow-lg sticky top-0 z-50">
              <div className="container mx-auto px-4">
                <div className="flex-1">
                  <a href="/" className="btn btn-ghost normal-case text-xl">
                    <span className="text-primary font-bold">Solana</span>
                    <span className="text-white">Swap</span>
                  </a>
                </div>
                <div className="flex-none">
                  <WalletButton />
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-8">
              {children}
            </main>

            <footer className="footer footer-center p-10 bg-base-200 text-base-content mt-20">
              <div>
                <p className="font-bold">
                  SolanaSwap DEX Aggregator
                </p>
                <p>Powered by Jupiter • Built for Indonesian DeFi Community</p>
                <p className="text-sm opacity-70">© 2024 - All rights reserved</p>
              </div>
            </footer>
          </div>
        </WalletProvider>
      </body>
    </html>
  );
}
