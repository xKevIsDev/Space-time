import { useEffect, useRef, useState, ReactNode } from 'react';

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        visible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function BlackHole() {
  return (
    <div className="relative w-full aspect-square">
      <div className="absolute inset-[5%] rounded-full border border-[var(--ember)]/30 animate-orbit" style={{ animationDuration: '40s' }}>
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--ember)] shadow-[0_0_12px_var(--ember)]" />
      </div>
      <div className="absolute inset-[12%] rounded-full border border-[var(--aurora)]/20 animate-counter-orbit" style={{ animationDuration: '60s' }}>
        <div className="absolute top-1/2 -right-0.5 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--aurora)] shadow-[0_0_8px_var(--aurora)]" />
      </div>

      <div className="absolute inset-[20%] rounded-full overflow-hidden">
        <div
          className="absolute inset-0 animate-orbit"
          style={{
            animationDuration: '8s',
            background:
              'conic-gradient(from 0deg, transparent 0%, rgba(212,163,115,0.6) 25%, transparent 50%, rgba(95,180,162,0.4) 75%, transparent 100%)',
            filter: 'blur(8px)',
          }}
        />
      </div>

      <div className="absolute inset-[28%] rounded-full bg-gradient-to-br from-[#f1d5b1] via-[var(--ember)] to-[#7a4a26] shadow-[0_0_60px_rgba(212,163,115,0.5)]" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[18%] h-[18%] rounded-full bg-black shadow-[inset_0_0_20px_rgba(0,0,0,1),0_0_40px_rgba(0,0,0,0.8)]" />

      <div className="absolute inset-0 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-[var(--ember)]/10 animate-ping"
            style={{ animationDuration: '4s', animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Moon({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative w-full aspect-square rounded-full bg-gradient-to-br from-[#e9e6dd] via-[#a8a294] to-[#3d3a32] shadow-[inset_-20px_-20px_40px_rgba(0,0,0,0.6),0_0_40px_rgba(233,230,221,0.15)]">
        <div className="absolute top-[20%] left-[30%] w-[12%] h-[12%] rounded-full bg-black/20" />
        <div className="absolute top-[55%] left-[20%] w-[8%] h-[8%] rounded-full bg-black/15" />
        <div className="absolute top-[35%] left-[55%] w-[15%] h-[15%] rounded-full bg-black/25" />
        <div className="absolute top-[70%] left-[60%] w-[6%] h-[6%] rounded-full bg-black/15" />
        <div className="absolute top-[15%] left-[65%] w-[5%] h-[5%] rounded-full bg-black/10" />
      </div>
      <div className="absolute inset-0 rounded-full bg-gradient-to-tl from-transparent via-transparent to-[var(--ink)]/5 mix-blend-screen pointer-events-none" />
    </div>
  );
}

export function GravitationalWaves() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--aurora)]/20"
          style={{
            width: `${20 + i * 25}%`,
            aspectRatio: '1',
            animation: `pulse-wave 6s ease-out infinite`,
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}
    </div>
  );
}

export function CometStreak() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute h-px"
        style={{
          top: '20%',
          left: '-10%',
          width: '40%',
          background: 'linear-gradient(90deg, transparent, var(--ember), transparent)',
          animation: 'streak 8s linear infinite',
          animationDelay: '0s',
        }}
      />
      <div
        className="absolute h-px"
        style={{
          top: '60%',
          left: '-10%',
          width: '30%',
          background: 'linear-gradient(90deg, transparent, var(--aurora), transparent)',
          animation: 'streak 12s linear infinite',
          animationDelay: '4s',
        }}
      />
    </div>
  );
}

export function ConstellationLines() {
  const points = [
    { x: 10, y: 20 },
    { x: 25, y: 35 },
    { x: 40, y: 22 },
    { x: 55, y: 40 },
    { x: 72, y: 28 },
    { x: 85, y: 50 },
    { x: 65, y: 65 },
    { x: 45, y: 75 },
    { x: 30, y: 60 },
    { x: 15, y: 70 },
  ];

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="constLine" x1="0" x2="1">
          <stop offset="0" stopColor="#d4a373" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d4a373" stopOpacity="0.4" />
          <stop offset="1" stopColor="#d4a373" stopOpacity="0" />
        </linearGradient>
      </defs>
      {points.slice(0, -1).map((p, i) => {
        const next = points[i + 1];
        return (
          <line
            key={i}
            x1={p.x}
            y1={p.y}
            x2={next.x}
            y2={next.y}
            stroke="url(#constLine)"
            strokeWidth="0.15"
            style={{
              animation: 'constellation 8s ease-in-out infinite',
              animationDelay: `${i * 0.4}s`,
            }}
          />
        );
      })}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="0.4"
          fill="#d4a373"
          style={{
            animation: 'pulse-soft 3s ease-in-out infinite',
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </svg>
  );
}

export function Satellite() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 animate-orbit" style={{ animationDuration: '90s' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative w-3 h-3 flex items-center justify-center">
            <div className="absolute w-3 h-px bg-[var(--ink-dim)]" />
            <div className="absolute w-px h-3 bg-[var(--ink-dim)]" />
            <div className="w-1 h-1 bg-[var(--aurora)] rounded-full shadow-[0_0_6px_var(--aurora)] animate-pulse-soft" />
          </div>
        </div>
      </div>
    </div>
  );
}
