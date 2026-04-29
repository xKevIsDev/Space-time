import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  tw: number;
  hue: number;
};

type Shooter = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  trail: { x: number; y: number }[];
};

type Nebula = {
  x: number;
  y: number;
  r: number;
  hue: string;
  drift: number;
};

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let stars: Star[] = [];
    let shooters: Shooter[] = [];
    let nebulae: Nebula[] = [];
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.floor((w * h) / 3500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        r: Math.random() * 1.4 + 0.2,
        tw: Math.random() * Math.PI * 2,
        hue: Math.random(),
      }));

      nebulae = [
        { x: w * 0.75, y: h * 0.25, r: Math.max(w, h) * 0.5, hue: '95, 180, 162', drift: 0 },
        { x: w * 0.15, y: h * 0.75, r: Math.max(w, h) * 0.45, hue: '212, 163, 115', drift: Math.PI },
        { x: w * 0.45, y: h * 0.55, r: Math.max(w, h) * 0.35, hue: '200, 211, 163', drift: Math.PI / 2 },
      ];
    };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scroll.current = window.scrollY;
    };

    const spawnShooter = () => {
      const fromTop = Math.random() > 0.4;
      const startX = fromTop ? Math.random() * w : -50;
      const startY = fromTop ? -50 : Math.random() * h * 0.5;
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.4;
      const speed = 6 + Math.random() * 8;
      shooters.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: 60 + Math.random() * 60,
        trail: [],
      });
    };

    let lastShoot = 0;
    let t = 0;

    const draw = (time: number) => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      const sy = scroll.current * 0.05;

      for (const n of nebulae) {
        const nx = n.x + Math.sin(t * 0.3 + n.drift) * 30;
        const ny = n.y + Math.cos(t * 0.2 + n.drift) * 20 - sy * 0.3;
        const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.r);
        grad.addColorStop(0, `rgba(${n.hue}, 0.08)`);
        grad.addColorStop(0.4, `rgba(${n.hue}, 0.03)`);
        grad.addColorStop(1, `rgba(${n.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      for (const s of stars) {
        const px = s.x + mouse.current.x * s.z * 18;
        const py = s.y + mouse.current.y * s.z * 18 - sy * s.z;
        const wrappedY = ((py % h) + h) % h;
        const tw = (Math.sin(t * 2 + s.tw) + 1) * 0.5;
        const alpha = 0.2 + tw * 0.8 * s.z;

        const hue = s.hue < 0.7 ? '233, 230, 221' : s.hue < 0.85 ? '212, 163, 115' : '95, 180, 162';
        ctx.beginPath();
        ctx.fillStyle = `rgba(${hue}, ${alpha})`;
        ctx.arc(px, wrappedY, s.r * (0.6 + tw * 0.6), 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.1 && tw > 0.7) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${hue}, ${alpha * 0.4})`;
          ctx.lineWidth = 0.4;
          ctx.moveTo(px - s.r * 4, wrappedY);
          ctx.lineTo(px + s.r * 4, wrappedY);
          ctx.moveTo(px, wrappedY - s.r * 4);
          ctx.lineTo(px, wrappedY + s.r * 4);
          ctx.stroke();
        }
      }

      if (time - lastShoot > 2200 && Math.random() > 0.4) {
        spawnShooter();
        lastShoot = time;
      }

      shooters = shooters.filter((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 18) s.trail.shift();

        for (let i = 0; i < s.trail.length; i++) {
          const p = s.trail[i];
          const a = (i / s.trail.length) * (1 - s.life / s.max);
          ctx.beginPath();
          ctx.fillStyle = `rgba(233, 230, 221, ${a * 0.8})`;
          ctx.arc(p.x, p.y, 1.2 * (i / s.trail.length), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        const headAlpha = 1 - s.life / s.max;
        const headGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 6);
        headGrad.addColorStop(0, `rgba(255, 255, 255, ${headAlpha})`);
        headGrad.addColorStop(1, `rgba(212, 163, 115, 0)`);
        ctx.fillStyle = headGrad;
        ctx.arc(s.x, s.y, 6, 0, Math.PI * 2);
        ctx.fill();

        return s.life < s.max && s.x < w + 100 && s.y < h + 100;
      });

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
