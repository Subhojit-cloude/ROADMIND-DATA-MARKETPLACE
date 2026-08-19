import { NavLink } from "react-router-dom";
import { Shield, Radio, ShoppingCart, Wallet as WalletIcon, Cpu } from "lucide-react";
import { useEffect, useState } from "react";
import { getWalletStats } from "../mockApi";

export default function Navbar() {
  const [balance, setBalance] = useState(0.005);
  
  // Periodically pull current wallet balance to keep navbar updated
  useEffect(() => {
    const updateBalance = async () => {
      const stats = await getWalletStats("0xVEHICLE_WALLET");
      if (stats) setBalance(stats.balance_x402);
    };
    
    updateBalance();
    
    // Check localStorage changes for updates
    const interval = setInterval(updateBalance, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { to: "/", label: "Home", icon: Cpu },
    { to: "/contribute", label: "Contribute", icon: Radio },
    { to: "/marketplace", label: "Marketplace", icon: ShoppingCart },
    { to: "/wallet", label: "Wallet", icon: WalletIcon },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0b10]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo / Branding */}
        <NavLink to="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-lg blur group-hover:bg-primary/40 transition-all duration-300"></div>
            <div className="relative p-2 bg-[#121318] border border-primary/40 rounded-lg text-primary">
              <Shield className="w-6 h-6 animate-pulse-slow" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-wider text-white group-hover:text-primary transition-colors">
              ROADMIND
            </span>
            <span className="font-mono text-[10px] text-primary/70 tracking-widest leading-none">
              DATA MARKETPLACE
            </span>
          </div>
        </NavLink>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded-lg font-display text-sm tracking-wide transition-all duration-200 border ${
                  isActive
                    ? "bg-primary/10 border-primary/30 text-primary shadow-[0_0_15px_rgba(0,209,255,0.05)]"
                    : "border-transparent text-[#bbc9cf] hover:text-white hover:bg-white/5"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Wallet Balance Widget */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="font-mono text-[10px] text-slate-400">0xVEHICLE...WALLET</span>
            <span className="font-mono text-xs text-primary font-semibold tracking-wider">
              {balance.toFixed(4)} RMD (x402)
            </span>
          </div>
          <div className="relative flex items-center justify-center p-2.5 bg-primary/10 border border-primary/20 rounded-full text-primary shadow-[0_0_12px_rgba(0,209,255,0.1)]">
            <WalletIcon className="w-4 h-4" />
          </div>
        </div>

      </div>
    </header>
  );
}
