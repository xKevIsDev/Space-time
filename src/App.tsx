import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Infinity as InfinityIcon, Compass, Telescope, Hourglass } from 'lucide-react';
import { Starfield } from './components/Starfield';
import { Clock } from './components/Clock';
import { Orbit } from './components/Orbit';
import { Thoughts } from './components/Thoughts';
import {
  Reveal,
  BlackHole,
  Moon,
  GravitationalWaves,
  CometStreak,
  ConstellationLines,
  Satellite,
} from './components/Cosmic';

function useScroll() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return y;
}

function useUTC() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

const eras = [
  { t: '13.8 Gyr ago', label: 'Singularity', desc: 'A point of infinite density. Space and time become words again.' },
  { t: '380 Kyr after', label: 'First light', desc: 'The cosmos cools. Photons free themselves from the plasma.' },
  { t: '4.6 Gyr ago', label: 'Sun ignites', desc: 'A yellow dwarf settles into a long, generous middle age.' },
  { t: 'Now', label: 'You, reading this', desc: 'Twelve billion years of contingency, momentarily aware of itself.' },
  { t: '5 Gyr ahead', label: 'Andromeda arrives', desc: 'Two galaxies braid into one. The night sky rearranges.' },
  { t: '∞', label: 'Heat death', desc: 'Entropy maximized. Time, in any meaningful sense, ends.' },
];

const principles = [
  {
    icon: Compass,
    k: '01',
    title: 'Space is curved',
    body: 'Mass tells spacetime how to bend. Spacetime tells mass how to move. Gravity is not a force — it is geometry.',
  },
  {
    icon: Hourglass,
    k: '02',
    title: 'Time is local',
    body: 'A clock on a mountain ticks faster than one in a valley. There is no universal "now" — only your now, and mine.',
  },
  {
    icon: Telescope,
    k: '03',
    title: 'Light is the limit',
    body: 'No signal travels faster than 299,792,458 m/s. The speed of light is the speed of cause — the rate at which the universe knows itself.',
  },
  {
    icon: InfinityIcon,
    k: '04',
    title: 'The past is luminous',
    body: 'Every star you see is a memory. The further you look, the deeper into history. The night sky is a museum of light.',
  },
];

function App() {
  const y = useScroll();
  const now = useUTC();

  const utc = `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}`;
  const julian = (now.getTime() / 86400000 + 2440587.5).toFixed(5);

  return (
    <div className="grain vignette relative">
      <Starfield />

      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm bg-[var(--void)]/40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 rounded-full border border-[var(--ember)]/60" />
              <div className="absolute inset-0 animate-orbit" style={{ animationDuration: '12s' }}>
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--ember)]" />
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--ink)]" />
            </div>
            <span className="font-display text-lg tracking-tight">Aeon</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[var(--ink-dim)]">
            <a href="#principles" className="hover:text-[var(--ink)] transition-colors">Principles</a>
            <a href="#timeline" className="hover:text-[var(--ink)] transition-colors">Timeline</a>
            <a href="#observatory" className="hover:text-[var(--ink)] transition-colors">Observatory</a>
            <a href="#transmit" className="hover:text-[var(--ink)] transition-colors">Transmit</a>
          </nav>
          <div className="font-mono text-xs text-[var(--ink-dim)] flex items-center gap-3">
            <span className="hidden sm:inline">UTC</span>
            <span className="text-[var(--ink)] tabular-nums">{utc}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--aurora)] animate-pulse-soft" />
          </div>
        </div>
      </header>

      <section id="top" className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 pt-24 pb-16">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-12 gap-6 md:gap-10 items-center">
            <div className="col-span-12 lg:col-span-7">
              <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-[var(--ember)]" />
                <span>A meditation, vol. I</span>
              </div>

              <h1 className="font-display font-light text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] tracking-tight mb-8">
                <span className="block">Space</span>
                <span className="block italic gold-shimmer">in the&nbsp;key of</span>
                <span className="block chromatic">Time.</span>
              </h1>

              <p className="text-lg md:text-xl text-[var(--ink-dim)] max-w-xl leading-relaxed text-pretty mb-10">
                The universe is not a stage we walk through. It is the walking, the stage, and the rhythm of footsteps — all at once. Aeon is a quiet field guide to the only two things we cannot step outside of.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#principles"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[var(--ink)] text-[var(--void)] hover:bg-[var(--ember)] transition-colors text-sm font-medium"
                >
                  Begin the descent
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </a>
                <a href="#observatory" className="group inline-flex items-center gap-2 text-sm text-[var(--ink-dim)] hover:text-[var(--ink)] transition-colors">
                  Open the observatory
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 relative">
              <div
                className="relative animate-drift"
                style={{ transform: `translateY(${y * -0.05}px)` }}
              >
                <Orbit />
                <Satellite />
              </div>
              <div className="absolute -bottom-2 left-0 right-0 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ink-dim)]">
                <span>Fig. 01</span>
                <span>Inner system / 4 bodies</span>
                <span>{julian} JD</span>
              </div>
            </div>
          </div>

          <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-white/5 pt-10">
            {[
              { k: 'c', v: '299,792,458', u: 'm·s⁻¹', l: 'speed of light' },
              { k: 'H₀', v: '67.4', u: 'km·s⁻¹·Mpc⁻¹', l: 'Hubble constant' },
              { k: 't', v: '13.787', u: 'Gyr', l: 'age of the universe' },
              { k: 'Λ', v: '1.1056×10⁻⁵²', u: 'm⁻²', l: 'cosmological constant' },
            ].map((s) => (
              <div key={s.k} className="group cursor-default">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--ember)] mb-2">{s.k}</div>
                <div className="font-display text-2xl md:text-3xl tabular-nums group-hover:text-[var(--ember)] transition-colors">{s.v}</div>
                <div className="font-mono text-[10px] text-[var(--ink-dim)] mt-1">{s.u}</div>
                <div className="text-xs text-[var(--ink-dim)] mt-2 italic">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="principles" className="relative py-24 md:py-40 px-6 md:px-10 border-t border-white/5 overflow-hidden">
        <CometStreak />
        <div className="absolute top-1/3 right-0 w-1/3 h-2/3 opacity-40 pointer-events-none">
          <ConstellationLines />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 md:mb-24 gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-4">II — Principles</div>
              <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-3xl text-balance">
                Four ideas that <span className="italic">undo</span> common sense.
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-dim)] max-w-xs italic leading-relaxed">
              "The most incomprehensible thing about the universe is that it is comprehensible." — Einstein, in a letter to Solovine, 1952.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            {principles.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.k} delay={idx * 120}>
                <article
                  className="group relative bg-[var(--void)] hover:bg-[var(--void-2)] p-8 md:p-12 transition-colors h-full"
                >
                  <div className="flex items-start justify-between mb-12">
                    <Icon className="w-7 h-7 text-[var(--ember)] group-hover:rotate-12 transition-transform duration-700" strokeWidth={1.25} />
                    <span className="font-mono text-xs text-[var(--ink-dim)] tracking-[0.3em]">{p.k}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl mb-4 leading-tight">{p.title}</h3>
                  <p className="text-[var(--ink-dim)] leading-relaxed max-w-md text-pretty">{p.body}</p>
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[var(--ember)] to-transparent group-hover:w-full transition-all duration-700" />
                  <div className="absolute top-4 right-4 w-1 h-1 rounded-full bg-[var(--ember)] animate-blink" style={{ animationDelay: `${idx * 0.5}s` }} />
                </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 px-6 md:px-10 border-t border-white/5 overflow-hidden">
        <GravitationalWaves />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-5 relative">
              <Reveal>
                <div
                  className="relative max-w-md mx-auto"
                  style={{ transform: `translateY(${(y - 600) * -0.04}px)` }}
                >
                  <BlackHole />
                </div>
              </Reveal>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)]">
                <div>Sgr A*</div>
                <div className="text-[var(--ember)]">4.3 M⊙</div>
                <div>26,000 ly</div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={120}>
                <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-6">
                  Interlude — At the edge of meaning
                </div>
                <h2 className="font-display text-4xl md:text-6xl leading-[1.0] tracking-tight mb-8 text-balance">
                  Where time <span className="italic">slows</span><br />and falls in.
                </h2>
                <div className="space-y-5 text-[var(--ink-dim)] leading-relaxed text-pretty">
                  <p>
                    A black hole is not a hole. It is a place where the curvature of spacetime becomes so steep that not even the present can climb out. Light arrives. Light does not leave.
                  </p>
                  <p>
                    To a distant observer, an object falling toward the event horizon never quite arrives. It dims, redshifts, and becomes a stilled photograph of itself — a final, frozen <span className="text-[var(--ember)]">now</span>.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="relative py-24 md:py-40 px-6 md:px-10 border-t border-white/5 overflow-hidden">
        <div
          className="absolute -right-20 top-20 w-72 h-72 opacity-50 pointer-events-none animate-float"
          style={{ transform: `translateY(${(y - 1400) * -0.08}px)` }}
        >
          <Moon />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <div className="mb-16 md:mb-20">
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-4">III — A timeline of everything</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-3xl text-balance">
              From the <span className="italic">first second</span><br />
              to the long silence.
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[var(--ember)]/40 to-transparent" />

            <div className="grid grid-cols-2 md:grid-cols-6 gap-x-4 gap-y-12 relative">
              {eras.map((e, i) => (
                <Reveal key={i} delay={i * 100} className="relative flex flex-col items-center text-center group">
                  <div
                    className={`relative ${i % 2 === 0 ? 'order-1 mb-6 md:mb-0 md:pb-12' : 'order-2 mt-6 md:mt-0 md:pt-12'}`}
                  >
                    {i % 2 === 0 ? (
                      <div className="md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 w-px h-8 bg-white/20" />
                    ) : (
                      <div className="md:absolute md:top-0 md:left-1/2 md:-translate-x-1/2 w-px h-8 bg-white/20" />
                    )}
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--ember)] mb-2">{e.t}</div>
                    <h4 className="font-display text-xl md:text-2xl mb-2 group-hover:text-[var(--ember)] transition-colors">{e.label}</h4>
                    <p className="text-xs text-[var(--ink-dim)] leading-relaxed max-w-[16rem] mx-auto text-pretty">{e.desc}</p>
                  </div>
                  <div className={`${i % 2 === 0 ? 'order-2' : 'order-1'} relative z-10`}>
                    <div className="relative">
                      <div className="absolute inset-0 w-3 h-3 rounded-full bg-[var(--ember)] animate-ping opacity-40" style={{ animationDuration: '3s', animationDelay: `${i * 0.4}s` }} />
                      <div className="relative w-3 h-3 rounded-full bg-[var(--ember)] shadow-[0_0_16px_4px_rgba(212,163,115,0.4)] group-hover:scale-150 transition-transform" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="observatory" className="relative py-24 md:py-40 px-6 md:px-10 border-t border-white/5 overflow-hidden">
        <CometStreak />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-5 lg:col-start-1">
              <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 rounded-full bg-[var(--ember)]/5 blur-3xl animate-pulse-soft" />
                <div className="relative aspect-square max-w-md mx-auto">
                  <Clock />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="border-t border-white/10 pt-3">
                    <div className="font-mono text-xs text-[var(--ink-dim)] mb-1">UTC</div>
                    <div className="font-display tabular-nums text-lg">{utc}</div>
                  </div>
                  <div className="border-t border-[var(--ember)]/30 pt-3">
                    <div className="font-mono text-xs text-[var(--ember)] mb-1">JD</div>
                    <div className="font-display tabular-nums text-lg">{julian}</div>
                  </div>
                  <div className="border-t border-white/10 pt-3">
                    <div className="font-mono text-xs text-[var(--ink-dim)] mb-1">UNIX</div>
                    <div className="font-display tabular-nums text-lg">{Math.floor(now.getTime() / 1000)}</div>
                  </div>
                </div>
              </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={150}>
              <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-6">IV — On the nature of now</div>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.0] tracking-tight mb-8 text-balance">
                The <span className="italic">present</span> is a polite fiction we agree to share.
              </h2>
              <div className="space-y-6 text-[var(--ink-dim)] leading-relaxed text-pretty">
                <p>
                  Light from the Sun reaches you eight minutes after it left. So when you feel its warmth, you are heated by a star that was, not the star that is. The same is true of every star in the sky — and, in smaller measures, of every face across a room.
                </p>
                <p>
                  We live, all of us, slightly in each other&rsquo;s pasts. The clock above keeps a local time. <span className="text-[var(--ember)]">Yours.</span> Somewhere on a fast-moving spacecraft, a different clock is keeping a different one — and neither is wrong.
                </p>
                <p className="font-display text-xl italic text-[var(--ink)]">
                  Time is what stops everything from happening at once. Space is what stops it from happening to you.
                </p>
              </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="transmit" className="relative py-24 md:py-40 px-6 md:px-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--ember)] mb-4">V — A modest beacon</div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-3xl text-balance">
              Send something <span className="italic">into the dark.</span>
            </h2>
          </div>
          <Thoughts />
        </div>
      </section>

      <footer className="relative border-t border-white/5 py-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="font-display text-2xl mb-2">Aeon</div>
              <p className="text-sm text-[var(--ink-dim)] max-w-md">
                A small, quiet artifact. Made of light, mostly.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-2 text-sm text-[var(--ink-dim)]">
              <a href="#principles" className="hover:text-[var(--ink)] transition-colors">Principles</a>
              <a href="#timeline" className="hover:text-[var(--ink)] transition-colors">Timeline</a>
              <a href="#observatory" className="hover:text-[var(--ink)] transition-colors">Observatory</a>
              <a href="#transmit" className="hover:text-[var(--ink)] transition-colors">Transmit</a>
              <a href="#top" className="hover:text-[var(--ink)] transition-colors">Top</a>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--ink-dim)]">
            <span>MMXXVI · all moments</span>
            <span>Compiled at JD {julian}</span>
            <span>The light arrives, eventually</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
