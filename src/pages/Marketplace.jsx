import { useState, useEffect } from "react";
import { getHazardPreview, queryHazards, getPurchases, recordPurchase } from "../mockApi";
import { payWithX402 } from "../x402";
import HazardTable from "../components/HazardTable";
import { ShoppingCart, Unlock, MapPin, Lock, CheckCircle, Navigation, Info } from "lucide-react";

export default function Marketplace() {
  const demoWallet = "0xVEHICLE_WALLET";

  // Data lists
  const [regions, setRegions] = useState([]);
  const [purchasedRegions, setPurchasedRegions] = useState([]);
  
  // Selected state
  const [activeRegion, setActiveRegion] = useState(null);
  const [regionHazards, setRegionHazards] = useState([]);
  const [isLoadingHazards, setIsLoadingHazards] = useState(false);
  const [purchaseTx, setPurchaseTx] = useState(null);

  // Billing confirmation Modal state
  const [confirmingRegion, setConfirmingRegion] = useState(null);

  // Load preview data and purchases
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const list = await getHazardPreview("bihar");
      setRegions(list);

      const purchases = await getPurchases(demoWallet);
      const purchasedNames = purchases.map((p) => p.region.toLowerCase());
      setPurchasedRegions(purchasedNames);

      // Default to bihar since it starts unlocked
      if (purchasedNames.includes("bihar")) {
        handleSelectRegion("bihar", true);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectRegion = async (regionName, isAlreadyUnlocked = false) => {
    setActiveRegion(regionName);
    setRegionHazards([]);
    setPurchaseTx(null);
    
    if (isAlreadyUnlocked || purchasedRegions.includes(regionName.toLowerCase())) {
      setIsLoadingHazards(true);
      try {
        const hazards = await queryHazards({ region: regionName });
        setRegionHazards(hazards);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoadingHazards(false);
      }
    }
  };

  const handleUnlockClick = (region) => {
    setConfirmingRegion(region);
  };

  const handleConfirmUnlock = async () => {
    if (!confirmingRegion) return;
    const region = confirmingRegion;
    const cost = region.price_x402 || 0.001;
    
    setConfirmingRegion(null);
    setIsLoadingHazards(true);

    try {
      // 1. Generate mock x402 payment transaction hash
      const txId = await payWithX402(cost, `Unlock hazard data for region: ${region.region.toUpperCase()}`);
      
      // 2. Record purchase in storage
      await recordPurchase(demoWallet, region.region, cost, txId);
      
      // 3. Update unlocked states
      setPurchasedRegions((prev) => [...prev, region.region.toLowerCase()]);
      setPurchaseTx(txId);
      
      // 4. Fetch the data
      const hazards = await queryHazards({ region: region.region, payment_tx: txId });
      setRegionHazards(hazards);
      
    } catch (err) {
      console.warn("Purchase failed:", err.message);
    } finally {
      setIsLoadingHazards(false);
    }
  };

  const isUnlocked = (regionName) => {
    return purchasedRegions.includes(regionName.toLowerCase());
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white font-display">
          Regional <span className="text-primary glow-text-primary">Hazard Marketplace</span>
        </h1>
        <p className="text-[#bbc9cf] text-sm font-sans max-w-2xl">
          Purchase high-fidelity geospatial road hazard datasets using simulated x402 utility tokens. Unlocked datasets are available immediately for navigation integrations.
        </p>
      </section>

      {/* Main Grid: Regions list (left) & Map Preview (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Regions Dataset Cards */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-4 h-4 text-primary" />
            <span className="font-mono text-xs uppercase text-slate-400 font-bold tracking-widest">
              Available Region Packs
            </span>
          </div>

          <div className="space-y-3">
            {regions.map((region) => {
              const unlocked = isUnlocked(region.region);
              const selected = activeRegion === region.region;

              return (
                <div 
                  key={region.region}
                  onClick={() => handleSelectRegion(region.region, unlocked)}
                  className={`glass-panel p-5 cursor-pointer flex flex-col justify-between transition-all border duration-200 ${
                    selected 
                      ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(0,209,255,0.05)]"
                      : "border-white/5 bg-[#121318]/30 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col space-y-1">
                      <span className="font-display font-bold text-white text-base capitalize">
                        {region.region} Dataset
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        ANOMALIES RECORDED: {region.hazard_count}
                      </span>
                    </div>
                    {unlocked ? (
                      <span className="p-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400" title="Unlocked">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="p-1.5 rounded-full bg-slate-800 border border-white/10 text-slate-400" title="Locked">
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500">AVERAGE SEVERITY</span>
                      <span className={`text-[10px] font-bold uppercase ${region.avg_severity === "high" ? "text-red-400" : "text-accent"}`}>
                        {region.avg_severity}
                      </span>
                    </div>

                    {unlocked ? (
                      <span className="text-[10px] text-primary/80 font-bold bg-primary/10 border border-primary/20 px-2 py-1 rounded">
                        UNLOCKED
                      </span>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUnlockClick(region);
                        }}
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-accent text-black font-bold font-display hover:bg-accent-light transition-all text-[11px]"
                      >
                        <Unlock className="w-3 h-3" />
                        <span>UNLOCK · {region.price_x402} x402</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Telemetry Map Simulation */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-accent" />
              <span className="font-mono text-xs uppercase text-slate-400 font-bold tracking-widest">
                Dynamic Coordinates Visualizer
              </span>
            </div>
            {activeRegion && (
              <span className="font-mono text-[10px] text-primary uppercase bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                TARGET: {activeRegion.toUpperCase()}
              </span>
            )}
          </div>

          {/* Map canvas container */}
          <div className="glass-panel border-white/10 bg-[#0a0b10] flex-1 min-h-[300px] relative overflow-hidden flex flex-col justify-between p-6">
            
            {/* Scanline pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,209,255,0.02),rgba(0,255,0,0.01),rgba(0,209,255,0.02))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-50 z-0"></div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0"></div>

            {/* Simulated Path Visualizer */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              {activeRegion ? (
                isUnlocked(activeRegion) ? (
                  /* Render coordinate nodes plotted on visual map */
                  <div className="relative w-full h-full">
                    {/* Glowing coordinate nodes */}
                    {regionHazards.map((h, i) => {
                      // Map simulated coordinates to pixels
                      const xPercent = 30 + (i * 25);
                      const yPercent = 40 + (i * 15 * (i % 2 === 0 ? 1 : -1));

                      return (
                        <div 
                          key={h.id} 
                          className="absolute flex flex-col items-center justify-center animate-pulse"
                          style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
                        >
                          <div className={`w-3.5 h-3.5 rounded-full border-2 bg-black flex items-center justify-center ${
                            h.severity === "high" ? "border-red-500 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "border-primary text-primary"
                          }`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                          </div>
                          
                          <div className="mt-1 px-1.5 py-0.5 rounded bg-black/85 border border-white/10 text-[8px] font-mono text-white leading-none whitespace-nowrap">
                            {h.hazard_type.toUpperCase()} ({h.confidence * 100}%)
                          </div>
                        </div>
                      );
                    })}

                    {/* Vector Lines connecting nodes */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                      <line x1="30%" y1="40%" x2="55%" y2="25%" stroke="#00d1ff" strokeWidth="1" strokeDasharray="4" />
                      <line x1="55%" y1="25%" x2="80%" y2="55%" stroke="#00d1ff" strokeWidth="1" strokeDasharray="4" />
                    </svg>

                    <div className="absolute top-4 left-4 bg-black/60 border border-white/5 p-2 rounded text-[9px] font-mono text-[#bbc9cf] space-y-1">
                      <div>MAP CENTER: PATNA RADAR</div>
                      <div>ACTIVE HAZARDS PLOTTED: {regionHazards.length}</div>
                    </div>
                  </div>
                ) : (
                  /* Locked state visual overlay */
                  <div className="text-center space-y-4 max-w-sm px-6 z-10">
                    <Lock className="w-10 h-10 text-slate-500 mx-auto animate-bounce" />
                    <div className="space-y-1">
                      <p className="font-display font-bold text-white text-sm">TELEMETRY LOCK ACTIVE</p>
                      <p className="font-sans text-[11px] text-slate-400">
                        Purchase the dataset to unlock full GPS telemetry and coordinates overlays.
                      </p>
                    </div>
                  </div>
                )
              ) : (
                <div className="text-center text-slate-500 space-y-2 z-10 font-mono text-xs">
                  <MapPin className="w-8 h-8 mx-auto opacity-40 animate-pulse" />
                  <span>SELECT A REGION TO INITIALIZE RADAR OVERLAY</span>
                </div>
              )}
            </div>

            {/* Bottom HUD info bar */}
            <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 mt-auto pt-2 border-t border-white/5 z-10 bg-black/20">
              <span>SAT_LINK: ONLINE // ENCRYPTION: SECURE_AES</span>
              <span>COORD_REF: EPSG:4326</span>
            </div>

          </div>
        </div>

      </div>

      {/* Decoded Data Output logs */}
      {activeRegion && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-white font-display uppercase tracking-wider">
              {isUnlocked(activeRegion) ? `Decoded Data Stream: ${activeRegion}` : `Preview Stream: ${activeRegion}`}
            </h2>
          </div>

          {isLoadingHazards ? (
            <div className="glass-panel p-12 text-center text-[#bbc9cf] font-mono">
              <span className="animate-spin inline-block mr-2 text-primary font-bold">/</span>
              DECODING DATAPACK TELEMETRY...
            </div>
          ) : isUnlocked(activeRegion) ? (
            <div className="space-y-3">
              {purchaseTx && (
                <div className="p-3.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-mono flex items-center space-x-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>
                    TRANSACTION CONFIRMED: Unlocked region via tx ID <strong>{purchaseTx}</strong>. Telemetry active.
                  </span>
                </div>
              )}
              <HazardTable hazards={regionHazards} />
            </div>
          ) : (
            <div className="glass-panel p-8 text-center text-slate-400 font-mono text-xs space-y-3">
              <Lock className="w-8 h-8 mx-auto opacity-50" />
              <p>DATA CONTAINS PROTECTED HASHES AND TELEMETRY LOGS</p>
              <p className="text-[10px] text-slate-500">
                Unlock the regional dataset package using RMD (x402) coins to reveal full table rows and map markers.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Premium Custom Billing Modal Overlay */}
      {confirmingRegion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm">
          <div className="glass-panel p-6 max-w-sm w-full border border-primary/45 bg-[#121318]/95 shadow-[0_0_30px_rgba(0,209,255,0.18)] space-y-6">
            <div className="flex items-center space-x-2.5 border-b border-white/5 pb-3">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <h3 className="font-display font-semibold text-white uppercase tracking-wider text-sm">
                Confirm x402 Billing
              </h3>
            </div>
            
            <div className="space-y-3 font-mono text-[11px] text-[#bbc9cf]">
              <div className="flex justify-between">
                <span>REGION DATASET:</span>
                <span className="text-white font-bold uppercase">{confirmingRegion.region}</span>
              </div>
              <div className="flex justify-between">
                <span>BILLING SCHEME:</span>
                <span className="text-white">x402 billing logic</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 text-primary font-bold text-xs">
                <span>AMOUNT DUE:</span>
                <span>{confirmingRegion.price_x402} x402</span>
              </div>
            </div>

            <div className="flex gap-3 text-[10px] font-mono font-bold tracking-widest pt-2">
              <button
                onClick={() => setConfirmingRegion(null)}
                className="flex-1 py-2 rounded border border-white/10 bg-[#121318] text-slate-400 hover:text-white hover:border-white/20 transition-all"
              >
                ABORT
              </button>
              <button
                onClick={handleConfirmUnlock}
                className="flex-1 py-2 rounded bg-primary text-black font-semibold hover:bg-primary-dim transition-all shadow-[0_0_15px_rgba(0,209,255,0.1)]"
              >
                CONFIRM PAY
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
