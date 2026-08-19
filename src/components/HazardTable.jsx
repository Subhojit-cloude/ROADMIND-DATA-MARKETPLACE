import { AlertTriangle, ShieldCheck, MapPin, Calendar, User } from "lucide-react";

export default function HazardTable({ hazards }) {
  if (!hazards || hazards.length === 0) {
    return (
      <div className="glass-panel p-8 text-center text-[#bbc9cf] font-mono">
        <AlertTriangle className="w-8 h-8 text-accent mx-auto mb-2 opacity-60" />
        NO SECURE TELEMETRY DATA RECORDED
      </div>
    );
  }

  const getSeverityStyle = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return "bg-red-500/10 text-red-400 border-red-500/30";
      case "medium":
        return "bg-accent/10 text-accent border-accent/30";
      case "low":
      default:
        return "bg-primary/10 text-primary border-primary/30";
    }
  };

  const getHazardLabel = (type) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const formatDate = (isoString) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + 
           " " + date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  return (
    <div className="w-full overflow-x-auto glass-panel border border-white/10 rounded-xl">
      <table className="w-full text-left border-collapse font-mono text-xs">
        
        {/* Table Head */}
        <thead className="bg-secondary/40 text-primary uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest">Type</th>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest">Location (Lat, Lon)</th>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest text-center">Severity</th>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest text-center">Confidence</th>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest">Timestamp</th>
            <th className="py-4 px-6 font-display font-medium text-[11px] tracking-widest">Contributor Node</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-white/5">
          {hazards.map((hazard, index) => (
            <tr 
              key={hazard.id || index} 
              className={`transition-colors duration-150 hover:bg-white/5 ${
                index % 2 === 0 ? "bg-[#1a1b26]/30" : "bg-transparent"
              }`}
            >
              
              {/* Type */}
              <td className="py-4 px-6 font-semibold text-white">
                <div className="flex items-center space-x-2">
                  <div className={`p-1 rounded bg-white/5 ${hazard.severity === "high" ? "text-red-400" : "text-primary"}`}>
                    <AlertTriangle className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-sans text-sm font-medium">{getHazardLabel(hazard.hazard_type)}</span>
                </div>
              </td>

              {/* Location */}
              <td className="py-4 px-6 text-[#bbc9cf]">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3 h-3 text-primary/70" />
                  <span>
                    {parseFloat(hazard.latitude).toFixed(5)}, {parseFloat(hazard.longitude).toFixed(5)}
                  </span>
                </div>
              </td>

              {/* Severity */}
              <td className="py-4 px-6 text-center">
                <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded-full border text-[10px] uppercase font-bold tracking-wider ${getSeverityStyle(hazard.severity)}`}>
                  {hazard.severity}
                </span>
              </td>

              {/* Confidence */}
              <td className="py-4 px-6">
                <div className="flex flex-col items-center justify-center">
                  <div className="w-20 bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-primary h-full rounded-full" 
                      style={{ width: `${(hazard.confidence || 0.9) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-primary/80 mt-1 font-semibold">
                    {Math.round((hazard.confidence || 0.9) * 100)}%
                  </span>
                </div>
              </td>

              {/* Timestamp */}
              <td className="py-4 px-6 text-[#bbc9cf]">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3 h-3 text-[#bbc9cf]/60" />
                  <span>{formatDate(hazard.timestamp)}</span>
                </div>
              </td>

              {/* Contributor Wallet */}
              <td className="py-4 px-6">
                <div className="flex items-center space-x-1.5 text-primary/95">
                  <User className="w-3.5 h-3.5 text-primary/60" />
                  <span className="truncate max-w-[120px]">
                    {hazard.contributor_wallet || hazard.wallet_address || "0xVEHICLE_WALLET"}
                  </span>
                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
