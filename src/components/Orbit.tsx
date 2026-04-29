export function Orbit() {
  return (
    <div className="relative w-full aspect-square animate-glow rounded-full">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] h-[26%] rounded-full bg-[var(--ember)]/10 blur-2xl animate-pulse-soft" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[18%] h-[18%] rounded-full bg-gradient-to-br from-[var(--ember)] via-[#f1d5b1] to-[#7a4a26] shadow-[0_0_80px_30px_rgba(212,163,115,0.25)]">
        <div className="absolute inset-0 rounded-full opacity-40 mix-blend-overlay animate-spin-slow"
          style={{
            background: 'conic-gradient(from 0deg, rgba(255,255,255,0.4), transparent 30%, rgba(0,0,0,0.5) 60%, transparent)',
          }}
        />
      </div>

      {[
        { size: 35, dur: '14s', dot: 4, color: 'bg-[var(--aurora)]', label: '0.39 AU' },
        { size: 52, dur: '22s', dot: 5, color: 'bg-[var(--signal)]', label: '0.72 AU' },
        { size: 70, dur: '34s', dot: 6, color: 'bg-[var(--ink)]', label: '1.00 AU' },
        { size: 88, dur: '52s', dot: 4, color: 'bg-[var(--ember)]', label: '1.52 AU' },
      ].map((o, i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center">
          <div
            className="relative rounded-full border border-white/10"
            style={{ width: `${o.size}%`, height: `${o.size}%` }}
          >
            <div
              className="absolute inset-0 animate-orbit"
              style={{ animationDuration: o.dur, animationDelay: `-${i * 3}s` }}
            >
              <div
                className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${o.color} shadow-lg`}
                style={{ width: o.dot, height: o.dot }}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="absolute inset-0 animate-counter-orbit" style={{ animationDuration: '120s' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      </div>
    </div>
  );
}
