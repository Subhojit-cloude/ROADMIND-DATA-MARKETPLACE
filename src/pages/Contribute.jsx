import { useState, useEffect } from "react";
import { submitHazard, getContributions } from "../mockApi";
import HazardTable from "../components/HazardTable";
import { Camera, Radio, Loader2, Play, AlertCircle, RefreshCw, Layers, CheckCircle2 } from "lucide-react";

export default function Contribute() {
  const demoWallet = "0xVEHICLE_WALLET";
  
  // Form/Simulate state
  const [hazardType, setHazardType] = useState("pothole");
  const [severity, setSeverity] = useState("high");
  const [confidence, setConfidence] = useState(0.94);
  const [latitude, setLatitude] = useState(25.5941);
  const [longitude, setLongitude] = useState(85.1376);
  
  // UI status states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [recentHazards, setRecentHazards] = useState([]);
  const [isLiveFeedPlaying, setIsLiveFeedPlaying] = useState(true);
  const [logs, setLogs] = useState([
    "SYS_INIT: Telemetry tracking node active",
    "GSP_GPS: High accuracy coordinates locked (85.1376, 25.5941)",
    "CAM_AI: Bounding box layer loaded"
  ]);

  // Load contributions on mount
  useEffect(() => {
    loadRecentContributions();
  }, []);

  const loadRecentContributions = async () => {
    try {
      const list = await getContributions(demoWallet);
      setRecentHazards(list);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRandomizeCoordinates = () => {
    // Generate slight variations around Patna, Bihar coordinates
    const randomLat = (25.59 + (Math.random() - 0.5) * 0.05).toFixed(5);
    const randomLon = (85.13 + (Math.random() - 0.5) * 0.05).toFixed(5);
    const randomConf = (0.75 + Math.random() * 0.23).toFixed(2);
    setLatitude(parseFloat(randomLat));
    setLongitude(parseFloat(randomLon));
    setConfidence(parseFloat(randomConf));
    
    addLog(`GPS_UPD: Updated telemetry lock -> (${randomLat}, ${randomLon})`);
  };

  const addLog = (msg) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 7)]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg(null);
    addLog(`SYS_REQ: Posting packet type: ${hazardType.toUpperCase()}...`);

    const payload = {
      hazard_type: hazardType,
      latitude: latitude,
      longitude: longitude,
      severity: severity,
      confidence: confidence,
      vehicle_id: "vehicle_1",
      wallet_address: demoWallet
    };

    try {
      const response = await submitHazard(payload);
      addLog(`SYS_ACK: Packet verified by validators. TX: 0xhash_${response.id}`);
      setSuccessMsg(`Hazard submitted! Reward: 0.0002 x402`);
      
      // Reload table
      await loadRecentContributions();
      
      // Auto dismiss success banner
      setTimeout(() => setSuccessMsg(null), 5000);
    } catch (err) {
      console.error(err);
      addLog(`ERR_VER: Network validation timed out`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      
      {/* Page Title */}
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold text-white font-display">
          Telemetry & <span className="text-primary glow-text-primary">Hazard Reporting</span>
        </h1>
        <p className="text-[#bbc9cf] text-xs font-mono">
          NODE UNIT: VEHICLE_1 // AUTHORIZED WORKSPACE: {demoWallet}
        </p>
      </section>

      {/* Main Grid: Live Feed (left) & Control Panel (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Live Feed Visualizer */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="glass-panel border-white/10 bg-[#121318]/40 p-4 relative overflow-hidden flex-1 min-h-[360px] flex flex-col justify-between">
            
            {/* HUD Status Overlay */}
            <div className="flex items-center justify-between text-[10px] font-mono text-[#bbc9cf] z-10">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                <span className="font-bold text-white tracking-widest">LIVE STREAM</span>
              </div>
              <div className="text-right">
                <span>FPS: 30.0 // RES: 1280x720</span>
              </div>
            </div>

            {/* Mock Video Graphic */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0b10]/90 z-0">
              {/* Scanline pattern overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-40"></div>
              
              {/* Simulated camera grid */}
              <div className="w-full h-full border border-white/5 relative p-4 flex flex-col justify-between">
                
                {/* Crosshair */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                  <div className="w-8 h-px bg-primary"></div>
                  <div className="h-8 w-px bg-primary"></div>
                </div>

                {isLiveFeedPlaying ? (
                  <div className="w-full h-full flex flex-col justify-between">
                    {/* Simulated highway road lines using canvas/CSS */}
                    <div className="absolute inset-x-0 bottom-0 h-44 overflow-hidden flex justify-center opacity-30">
                      <div className="w-px h-full bg-primary/40 rotate-[35deg] origin-bottom-left absolute left-12"></div>
                      <div className="w-px h-full bg-primary/40 -rotate-[35deg] origin-bottom-right absolute right-12"></div>
                      {/* Bounding box overlays */}
                      <div className="absolute bottom-8 left-1/4 w-32 h-20 border-2 border-red-500 rounded bg-red-500/10 flex flex-col justify-between p-1 animate-pulse">
                        <span className="text-[8px] font-mono text-red-400 font-bold bg-black/60 px-1 py-0.5 rounded leading-none w-max">
                          POTHOLE: {Math.round(confidence * 100)}%
                        </span>
                        <span className="text-[7px] font-mono text-white/50 text-right leading-none">
                          LAT: {latitude.toFixed(4)}
                        </span>
                      </div>

                      <div className="absolute bottom-20 right-1/4 w-24 h-16 border border-accent rounded bg-accent/5 flex flex-col justify-between p-1">
                        <span className="text-[8px] font-mono text-accent font-bold bg-black/60 px-1 py-0.5 rounded leading-none w-max">
                          DEBRIS: 88%
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 text-center space-y-1 z-10 pointer-events-none">
                      <Camera className="w-8 h-8 text-primary mx-auto opacity-70 animate-pulse" />
                      <p className="font-mono text-xs text-primary/70">ROAD SENSOR CORRELATION IN PROGRESS</p>
                    </div>
                  </div>
                ) : (
                  <div className="m-auto text-center space-y-3 z-10">
                    <button 
                      onClick={() => setIsLiveFeedPlaying(true)} 
                      className="p-3 rounded-full bg-primary/20 border border-primary/40 text-primary hover:bg-primary/30 transition-colors"
                    >
                      <Play className="w-6 h-6" />
                    </button>
                    <p className="font-mono text-xs text-slate-500">Telemetry feed paused</p>
                  </div>
                )}

              </div>
            </div>

            {/* Bottom Controls inside video HUD */}
            <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 z-10 mt-auto pt-2 border-t border-white/5">
              <span>LAT: {latitude.toFixed(5)} // LON: {longitude.toFixed(5)}</span>
              <button 
                onClick={() => setIsLiveFeedPlaying(!isLiveFeedPlaying)} 
                className="hover:text-primary transition-colors uppercase"
              >
                {isLiveFeedPlaying ? "[ PAUSE FEED ]" : "[ PLAY FEED ]"}
              </button>
            </div>

          </div>

          {/* Telemetry Debug Log output */}
          <div className="glass-panel border-white/5 bg-[#121318]/20 p-4 h-32 flex flex-col justify-between">
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest border-b border-white/5 pb-1">
              Live Sensor Log Packets
            </span>
            <div className="font-mono text-[10px] text-[#bbc9cf] space-y-1 overflow-y-auto mt-2 flex-1 scrollbar-thin">
              {logs.map((log, i) => (
                <div key={i} className="truncate">
                  <span className="text-primary/70 font-semibold">{`>>`}</span> {log}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Simulation Controls Form */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="glass-panel border-white/10 bg-[#121318]/50 p-6 flex flex-col justify-between h-full relative">
            <div className="space-y-6">
              
              <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                <Radio className="w-5 h-5 text-primary animate-pulse" />
                <h2 className="font-display font-semibold text-white uppercase tracking-wider text-sm">
                  Telemetry Simulation Kit
                </h2>
              </div>

              {/* Success Notification */}
              {successMsg && (
                <div className="flex items-center space-x-2.5 p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono animate-fadeIn">
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Hazard Type Select */}
                <div className="flex flex-col space-y-1">
                  <label className="font-mono text-[10px] text-slate-400 uppercase">Hazard Type</label>
                  <select 
                    value={hazardType} 
                    onChange={(e) => {
                      setHazardType(e.target.value);
                      addLog(`SYS_VAL: Changed simulator target type: ${e.target.value.toUpperCase()}`);
                    }}
                    className="bg-surface-low border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:border-primary focus:outline-none"
                  >
                    <option value="pothole">Pothole</option>
                    <option value="debris">Debris / Road Obstruction</option>
                    <option value="cracked_road">Cracked Road Surface</option>
                    <option value="flooding">Flooding / Waterlogging</option>
                    <option value="construction">Work Zone / Construction</option>
                  </select>
                </div>

                {/* Severity Choice */}
                <div className="flex flex-col space-y-1">
                  <label className="font-mono text-[10px] text-slate-400 uppercase">Severity Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["low", "medium", "high"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => {
                          setSeverity(level);
                          addLog(`SYS_VAL: Changed simulator severity index: ${level.toUpperCase()}`);
                        }}
                        className={`py-1.5 rounded-lg text-[10px] font-mono font-semibold uppercase tracking-wider border transition-all ${
                          severity === level
                            ? level === "high"
                              ? "bg-red-500/15 border-red-500/50 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]"
                              : level === "medium"
                              ? "bg-accent/15 border-accent/50 text-accent shadow-[0_0_10px_rgba(255,184,0,0.1)]"
                              : "bg-primary/15 border-primary/50 text-primary shadow-[0_0_10px_rgba(0,209,255,0.1)]"
                            : "bg-[#121318] border-white/5 text-slate-400 hover:text-white"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Coordinates Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="font-mono text-[10px] text-slate-400 uppercase">Latitude</label>
                    <input 
                      type="number" 
                      step="0.000001"
                      value={latitude}
                      onChange={(e) => setLatitude(parseFloat(e.target.value))}
                      className="bg-surface-low border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <label className="font-mono text-[10px] text-slate-400 uppercase">Longitude</label>
                    <input 
                      type="number" 
                      step="0.000001"
                      value={longitude}
                      onChange={(e) => setLongitude(parseFloat(e.target.value))}
                      className="bg-surface-low border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Slide Range for Confidence */}
                <div className="flex flex-col space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="uppercase">Confidence Score</span>
                    <span className="text-primary font-bold">{Math.round(confidence * 100)}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0.50"
                    max="1.00"
                    step="0.01"
                    value={confidence}
                    onChange={(e) => setConfidence(parseFloat(e.target.value))}
                    className="w-full accent-primary bg-white/5 border-none h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Controls Area */}
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleRandomizeCoordinates}
                    className="flex items-center justify-center p-2.5 rounded-lg border border-white/10 bg-[#121318] text-slate-400 hover:text-white hover:border-white/20 transition-all text-xs font-mono"
                    title="Simulate Movement GPS"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg bg-primary text-black font-semibold font-display hover:bg-primary-dim disabled:opacity-50 disabled:cursor-not-allowed text-xs transition-all shadow-[0_0_15px_rgba(0,209,255,0.15)] hover:shadow-[0_0_20px_rgba(0,209,255,0.3)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>VERIFYING PACKETS...</span>
                      </>
                    ) : (
                      <>
                        <Layers className="w-4 h-4" />
                        <span>DETECT & SUBMIT HAZARD</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

            {/* Informational block */}
            <div className="mt-8 pt-4 border-t border-white/5 text-[10px] font-mono text-slate-400 space-y-2">
              <div className="flex justify-between items-center">
                <span>REWARD PER PACKET:</span>
                <span className="text-primary font-bold">0.0002 RMD</span>
              </div>
              <div className="flex justify-between items-center">
                <span>NETWORK STATUS:</span>
                <span className="text-emerald-400 font-bold">SECURE_SYNC_OK</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Section: Recent Contributions list */}
      <section className="space-y-4 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-white font-display uppercase tracking-wider">
              Recent Node Uploads
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400">
            TOTAL PACKETS SENT: {recentHazards.length}
          </span>
        </div>
        
        {/* Table representation */}
        <HazardTable hazards={recentHazards} />
      </section>

    </div>
  );
}
