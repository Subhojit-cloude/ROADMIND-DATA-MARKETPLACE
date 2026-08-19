import { Link } from "react-router-dom";
import { Radio, ShoppingCart, Wallet, ArrowRight, Activity, Map, Cpu, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { getWalletStats, getContributions } from "../mockApi";

export default function Home() {
  const [stats, setStats] = useState({
    balance: 0.005,
    contributed: 7
  });

  useEffect(() => {
    const loadStats = async () => {
      const wStats = await getWalletStats("0xVEHICLE_WALLET");
      const contribs = await getContributions("0xVEHICLE_WALLET");
      setStats({
        balance: wStats ? wStats.balance_x402 : 0.005,
        contributed: contribs ? contribs.length : 7
      });
    };
    loadStats();
  }, []);

  const systemStats = [
    { label: "Global Nodes Active", value: "284", icon: Cpu, color: "text-primary" },
    { label: "Secured Telemetry Mapped", value: "14,832 km", icon: Map, color: "text-accent" },
    { label: "Verified Road Anomalies", value: "3,142", icon: ShieldAlert, color: "text-red-400" },
    { label: "x402 Rewards Generated", value: "84.529 RMD", icon: Activity, color: "text-emerald-400" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      
      {/* Hero Header Section */}
      <section className="text-center space-y-4 max-w-3xl mx-auto py-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono tracking-widest uppercase mb-4 animate-pulse">
          <Activity className="w-3.5 h-3.5" />
          <span>ROAD INTELLIGENCE PROTOCOL ACTIVE</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display">
          RoadMind <span className="text-primary glow-text-primary">Data Marketplace</span>
        </h1>
        <p className="text-[#bbc9cf] text-sm md:text-base font-sans leading-relaxed">
          Contribute road hazard data, browse global hazard insights, and earn rewards. The decentralized intelligence layer for next-generation mobility.
        </p>
      </section>

      {/* Grid of Global Stats (HUD Visualizer style) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {systemStats.map((item, idx) => (
          <div key={idx} className="glass-panel p-4 flex items-center space-x-4 border border-white/5 bg-[#121318]/40">
            <div className={`p-2.5 rounded bg-white/5 border border-white/5 ${item.color}`}>
              <item.icon className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">{item.label}</span>
              <span className="font-mono text-sm font-bold text-white mt-0.5">{item.value}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Three Main Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Contribute */}
        <Link 
          to="/contribute" 
          className="glass-panel p-6 glass-panel-hover flex flex-col justify-between group border border-white/10 hover:border-primary/30 h-80"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                NODE_UPLOAD
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors font-display mb-2">
              Contribute Hazard Data
            </h3>
            <p className="text-[#bbc9cf] text-xs font-sans leading-relaxed">
              Upload telemetry, dashcam streams, or manual hazard reports. Validate node data and earn protocol tokens.
            </p>
          </div>
          <div className="flex items-center text-primary text-xs font-mono font-semibold tracking-wider pt-4 border-t border-white/5 mt-auto">
            <span>START CONTRIBUTING</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 2: Marketplace */}
        <Link 
          to="/marketplace" 
          className="glass-panel p-6 glass-panel-hover flex flex-col justify-between group border border-white/10 hover:border-primary/30 h-80"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 text-accent">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                DATA_MARKET
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors font-display mb-2">
              Browse Hazard Marketplace
            </h3>
            <p className="text-[#bbc9cf] text-xs font-sans leading-relaxed">
              Access real-time, global hazard maps. Purchase high-fidelity datasets for autonomous vehicle training and routing.
            </p>
          </div>
          <div className="flex items-center text-accent text-xs font-mono font-semibold tracking-wider pt-4 border-t border-white/5 mt-auto">
            <span>EXPLORE MAP</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 3: Wallet */}
        <Link 
          to="/wallet" 
          className="glass-panel p-6 glass-panel-hover flex flex-col justify-between group border border-white/10 hover:border-primary/30 h-80"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Wallet className="w-6 h-6" />
              </div>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                x402_LEDGER
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors font-display mb-2">
              Wallet & Stats
            </h3>
            <p className="text-[#bbc9cf] text-xs font-sans leading-relaxed">
              Track your earnings, stake tokens for network security, and monitor your node's performance metrics.
            </p>
          </div>
          <div className="flex items-center justify-between text-emerald-400 text-xs font-mono font-semibold tracking-wider pt-4 border-t border-white/5 mt-auto">
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-slate-400 font-normal">CURRENT BALANCE</span>
              <span className="text-white text-xs">{stats.balance.toFixed(4)} RMD</span>
            </div>
            <div className="flex items-center">
              <span>MONITOR NODE</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

      </section>

      {/* Futuristic Technical Documentation Grid Segment */}
      <section className="glass-panel p-8 bg-[#121318]/30 border border-white/5 space-y-6">
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-4 bg-primary rounded-full"></div>
          <h2 className="text-lg font-bold text-white uppercase tracking-wider font-display">
            Decentralized Verification Protocol (x402)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#bbc9cf] text-xs font-sans leading-relaxed">
          <div className="space-y-3">
            <p>
              RoadMind operates as a zero-trust network. Mobile vehicle nodes continuously submit localized sensor packets containing geospatial tags, obstacle descriptions, and confidence levels.
            </p>
            <p>
              Validation nodes verify submissions in parallel using standard computer-vision algorithms, checking against duplicate spatial coordinates.
            </p>
          </div>
          <div className="space-y-3">
            <p>
              Validated data is indexed, packaged by region, and posted to the marketplace. High-fidelity hazard datasets can be acquired via simulated x402 ledger tokens.
            </p>
            <p>
              The x402 standard provides decentralized billing agreements and cryptographic proof-of-purchase in real-time.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-slate-500 font-mono text-[10px] gap-4">
        <span>© 2026 ROADMIND INC. ALL NETWORK RIGHTS SECURED.</span>
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-primary transition-colors">DOCUMENTATION</a>
          <a href="#" className="hover:text-primary transition-colors">PRIVACY</a>
          <a href="#" className="hover:text-primary transition-colors">TERMS</a>
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>API ONLINE</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
