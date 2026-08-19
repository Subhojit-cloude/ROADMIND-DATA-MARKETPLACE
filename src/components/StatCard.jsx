export default function StatCard({ title, value, subtext, icon: Icon, color = "primary", className = "" }) {
  const colorGlows = {
    primary: "shadow-[0_0_15px_rgba(0,209,255,0.08)] hover:shadow-[0_0_20px_rgba(0,209,255,0.15)] hover:border-primary/40",
    accent: "shadow-[0_0_15px_rgba(255,184,0,0.08)] hover:shadow-[0_0_20px_rgba(255,184,0,0.15)] hover:border-accent/40",
    red: "shadow-[0_0_15px_rgba(239,68,68,0.08)] hover:shadow-[0_0_20px_rgba(239,68,68,0.15)] hover:border-red-500/40",
  };

  const textColors = {
    primary: "text-primary",
    accent: "text-accent",
    red: "text-red-400",
  };

  return (
    <div className={`glass-panel p-6 glass-panel-hover hud-border ${colorGlows[color] || colorGlows.primary} ${className}`}>
      <div className="flex items-start justify-between">
        
        {/* Metric info */}
        <div className="flex flex-col space-y-1">
          <span className="font-mono text-xs text-[#bbc9cf]/85 uppercase tracking-widest">
            {title}
          </span>
          <span className="font-mono text-3xl font-bold tracking-tight text-white mt-1">
            {value}
          </span>
        </div>

        {/* Icon container */}
        {Icon && (
          <div className={`p-3 rounded-lg bg-white/5 border border-white/10 ${textColors[color] || textColors.primary}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}

      </div>

      {/* Subtext info */}
      {subtext && (
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>{subtext}</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-primary">
            LIVE SECURE
          </span>
        </div>
      )}

    </div>
  );
}
