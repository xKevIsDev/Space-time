import { useEffect, useState } from 'react';

export function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 50);
    return () => clearInterval(id);
  }, []);

  const ms = now.getTime();
  const seconds = (ms / 1000) % 60;
  const minutes = (ms / 60000) % 60;
  const hours = (ms / 3600000) % 12;

  const sec = (seconds / 60) * 360;
  const min = (minutes / 60) * 360;
  const hr = (hours / 12) * 360 + (minutes / 60) * 30;

  return (
    <div className="relative w-full aspect-square">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-[6%] rounded-full border border-white/5" />
      <div className="absolute inset-[14%] rounded-full border-dashed border border-white/5 animate-counter-orbit" />

      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 origin-bottom"
          style={{
            transform: `translate(-50%, -100%) rotate(${i * 6}deg)`,
            height: '50%',
          }}
        >
          <div
            className={`mx-auto ${i % 5 === 0 ? 'w-px h-3 bg-[var(--ink)]/60' : 'w-px h-1.5 bg-[var(--ink)]/20'}`}
          />
        </div>
      ))}

      {[3, 6, 9, 12].map((n) => {
        const angle = (n / 12) * 360;
        const rad = (angle - 90) * (Math.PI / 180);
        const x = 50 + Math.cos(rad) * 40;
        const y = 50 + Math.sin(rad) * 40;
        return (
          <div
            key={n}
            className="absolute font-display text-[var(--ink-dim)] text-sm"
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
          >
            {n === 12 ? 'XII' : n === 3 ? 'III' : n === 6 ? 'VI' : 'IX'}
          </div>
        );
      })}

      <div
        className="absolute left-1/2 top-1/2 origin-bottom transition-transform"
        style={{ transform: `translate(-50%, -100%) rotate(${hr}deg)`, height: '28%' }}
      >
        <div className="mx-auto w-[3px] h-full bg-[var(--ink)] rounded-full" />
      </div>

      <div
        className="absolute left-1/2 top-1/2 origin-bottom transition-transform"
        style={{ transform: `translate(-50%, -100%) rotate(${min}deg)`, height: '38%' }}
      >
        <div className="mx-auto w-[2px] h-full bg-[var(--ink)] rounded-full" />
      </div>

      <div
        className="absolute left-1/2 top-1/2 origin-bottom"
        style={{ transform: `translate(-50%, -100%) rotate(${sec}deg)`, height: '44%' }}
      >
        <div className="mx-auto w-px h-full bg-[var(--ember)]" />
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--ember)] shadow-[0_0_12px_var(--ember)]" />
    </div>
  );
}
