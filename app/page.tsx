import { SwapInterface } from '@/components/SwapInterface';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] py-8">
      {/* Hero Section */}
      <div className="text-center mb-8 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold gradient-text">
          Swap Token Solana
        </h1>
        <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto px-4">
          Platform swap terbaik dengan harga optimal menggunakan Jupiter
          Aggregator. Cepat, aman, dan mudah digunakan.
        </p>
        <div className="flex gap-2 justify-center items-center text-sm opacity-70">
          <div className="badge badge-success gap-2">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
            Mainnet Beta
          </div>
          <div className="badge badge-primary">Powered by Jupiter</div>
          <div className="badge badge-secondary">Made in Indonesia 🇮🇩</div>
        </div>
      </div>

      {/* Swap Interface */}
      <SwapInterface />

      {/* Features Section */}
      <div className="mt-16 w-full max-w-5xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-200 shadow-lg card-hover">
            <div className="card-body items-center text-center">
              <svg
                className="w-12 h-12 text-primary mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <h3 className="card-title text-lg">Cepat & Efisien</h3>
              <p className="text-sm opacity-70">
                Transaksi instan dengan gas fee minimal di jaringan Solana
              </p>
            </div>
          </div>

          <div className="card bg-base-200 shadow-lg card-hover">
            <div className="card-body items-center text-center">
              <svg
                className="w-12 h-12 text-primary mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="card-title text-lg">Harga Terbaik</h3>
              <p className="text-sm opacity-70">
                Jupiter Aggregator menemukan rute terbaik dengan harga optimal
              </p>
            </div>
          </div>

          <div className="card bg-base-200 shadow-lg card-hover">
            <div className="card-body items-center text-center">
              <svg
                className="w-12 h-12 text-primary mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <h3 className="card-title text-lg">Aman & Terpercaya</h3>
              <p className="text-sm opacity-70">
                Non-custodial wallet dengan keamanan tingkat enterprise
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mt-12 w-full max-w-3xl px-4">
        <div className="stats stats-vertical md:stats-horizontal shadow w-full bg-base-200">
          <div className="stat">
            <div className="stat-title">Network</div>
            <div className="stat-value text-primary text-2xl">Solana</div>
            <div className="stat-desc">Mainnet Beta</div>
          </div>

          <div className="stat">
            <div className="stat-title">DEX Aggregator</div>
            <div className="stat-value text-primary text-2xl">Jupiter</div>
            <div className="stat-desc">Best rates guaranteed</div>
          </div>

          <div className="stat">
            <div className="stat-title">Average Fee</div>
            <div className="stat-value text-primary text-2xl">~$0.00025</div>
            <div className="stat-desc">Ultra low transaction cost</div>
          </div>
        </div>
      </div>
    </div>
  );
}
