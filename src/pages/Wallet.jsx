import { useState, useEffect } from "react";
import { getWalletStats, getContributions, getPurchases } from "../mockApi";
import StatCard from "../components/StatCard";
import HazardTable from "../components/HazardTable";
import { Wallet as WalletIcon, CheckSquare, TrendingUp, ShoppingBag, Search, Loader2, ArrowUpRight, ArrowDownRight, Clock, FileText } from "lucide-react";

export default function Wallet() {
  const [address, setAddress] = useState("0xVEHICLE_WALLET");
  const [walletStats, setWalletStats] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load wallet stats and records on mount
  useEffect(() => {
    handleLoadWallet(address);
  }, []);

  const handleLoadWallet = async (walletAddress) => {
    if (!walletAddress.trim()) return;
    setIsLoading(true);
    try {
      const stats = await getWalletStats(walletAddress);
      setWalletStats(stats);

      const contribs = await getContributions(walletAddress);
      setContributions(contribs);

      const bought = await getPurchases(walletAddress);
      setPurchases(bought);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleLoadWallet(address);
  };

  const formatDate = (isoString) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) + " " +
           date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Page Title & Search bar */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-white/5 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-white font-display">
            Ledger & <span className="text-primary glow-text-primary">Node Wallet</span>
          </h1>
          <p className="text-[#bbc9cf] text-xs font-mono">
            MANAGE RMD (x402) UTILITY BALANCE AND TELEMETRY TRANSACTIONS
          </p>
        </div>

        {/* Ghost-style wallet search input */}
        <form onSubmit={handleFormSubmit} className="flex items-end space-x-3 max-w-md w-full">
          <div className="flex-1 relative">
            <input 
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter Wallet Address (e.g. 0x...)"
              className="w-full bg-transparent border-b border-white/20 py-2 px-1 text-sm font-mono text-white focus:border-primary focus:outline-none transition-all duration-300 focus:shadow-[0_4px_12px_-4px_rgba(0,209,255,0.2)]"
            />
            <span className="absolute right-2 bottom-2 text-slate-500 font-mono text-[9px]">
              x402_ADDR
            </span>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center space-x-1.5 px-4 py-2 rounded-lg bg-primary text-black font-semibold font-display hover:bg-primary-dim transition-all text-xs shadow-[0_0_15px_rgba(0,209,255,0.1)]"
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
            <span>LOAD LEDGER</span>
          </button>
        </form>
      </section>

      {/* Stats Cards Section */}
      {walletStats && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Available Balance"
            value={`${walletStats.balance_x402.toFixed(4)} RMD`}
            subtext="Available for purchase"
            icon={WalletIcon}
            color="primary"
          />
          <StatCard 
            title="Data Packages Contributed"
            value={contributions.length.toString()} // Dynamic matching state!
            subtext="Validated telemetry packets"
            icon={CheckSquare}
            color="accent"
          />
          <StatCard 
            title="Total Rewards Earned"
            value={`${walletStats.rewards_earned_x402.toFixed(4)} RMD`}
            subtext="Reward generation active"
            icon={TrendingUp}
            color="primary"
          />
          <StatCard 
            title="Spent on Market Datasets"
            value={`${walletStats.spent_on_data_x402.toFixed(4)} RMD`}
            subtext="Acquired regional packages"
            icon={ShoppingBag}
            color="accent"
          />
        </section>
      )}

      {/* Grid: Contributions Log (left/large) & Purchases Invoice Log (right/small) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: My Data Contributions */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-white font-display uppercase tracking-wider">
              Node Contributions Log
            </h2>
          </div>
          <HazardTable hazards={contributions} />
        </div>

        {/* Right Column: purchased datasets invoices */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-accent rounded-full"></div>
            <h2 className="text-lg font-bold text-white font-display uppercase tracking-wider">
              Purchase Invoice History
            </h2>
          </div>

          <div className="glass-panel border-white/15 bg-[#121318]/30 p-4 space-y-4">
            {purchases.length === 0 ? (
              <div className="text-center py-8 text-slate-500 font-mono text-xs">
                NO PURCHASES FOUND ON-CHAIN
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {purchases.map((purchase) => (
                  <div 
                    key={purchase.id} 
                    className="p-3 bg-[#0d0e13]/60 border border-white/5 rounded-lg flex flex-col justify-between space-y-2 font-mono text-[11px]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-1">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        <span className="font-bold text-white uppercase tracking-wider">
                          {purchase.region} REGION
                        </span>
                      </div>
                      <span className="text-red-400 font-bold flex items-center">
                        <ArrowDownRight className="w-3 h-3 mr-0.5" />
                        -{purchase.amount_paid_x402.toFixed(4)} RMD
                      </span>
                    </div>

                    <div className="flex flex-col text-[10px] text-slate-400 space-y-1">
                      <div className="flex justify-between">
                        <span>TX ID:</span>
                        <span className="text-primary tracking-tight truncate max-w-[140px]" title={purchase.payment_tx}>
                          {purchase.payment_tx}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>TIMESTAMP:</span>
                        <span className="text-[#bbc9cf]/80 flex items-center">
                          <Clock className="w-2.5 h-2.5 mr-1 text-slate-500" />
                          {formatDate(purchase.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Small staking callout */}
            <div className="pt-4 border-t border-white/5 text-[10px] font-mono text-slate-400 leading-normal space-y-2">
              <span className="text-primary font-bold">PRO-TIP: STAKING PROTOCOL</span>
              <p className="text-xs font-sans text-[#bbc9cf]">
                Lock your RMD tokens to gain premium discounts on dataset downloads. Current staking APY is 8.4%.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
