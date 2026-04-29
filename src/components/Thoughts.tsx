import { useEffect, useState, FormEvent } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { supabase, CosmicThought } from '../lib/supabase';

function formatCoord() {
  const ra = `${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`;
  const dec = `${Math.random() > 0.5 ? '+' : '-'}${Math.floor(Math.random() * 90)}°`;
  return `${ra} / ${dec}`;
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export function Thoughts() {
  const [thoughts, setThoughts] = useState<CosmicThought[]>([]);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('cosmic_thoughts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(12);
      if (active && data) setThoughts(data);
      setLoading(false);
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    const payload = {
      author: author.trim() || 'Wanderer',
      thought: text.trim().slice(0, 280),
      coordinate: formatCoord(),
    };
    const { data, error } = await supabase
      .from('cosmic_thoughts')
      .insert(payload)
      .select()
      .maybeSingle();
    if (!error && data) {
      setThoughts((prev) => [data, ...prev].slice(0, 12));
      setText('');
    }
    setSubmitting(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--ink-dim)] uppercase tracking-[0.3em] mb-6">
          <Sparkles className="w-3 h-3" />
          <span>Transmit</span>
        </div>
        <h3 className="font-display text-3xl md:text-4xl leading-[1.1] mb-4 text-balance">
          Leave a thought
          <br />
          <span className="italic text-[var(--ember)]">at this coordinate.</span>
        </h3>
        <p className="text-[var(--ink-dim)] text-sm leading-relaxed mb-8 max-w-sm">
          Your words become a small light, fixed at the time and place you sent them. Future readers will see where, and when, you were.
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Signed, anonymous wanderer"
            maxLength={40}
            className="w-full bg-transparent border-b border-white/15 focus:border-[var(--ember)] outline-none py-2 text-sm placeholder:text-[var(--ink-dim)]/60 transition-colors"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="A single line. A question. A coordinate of feeling."
            rows={4}
            maxLength={280}
            className="w-full bg-transparent border-b border-white/15 focus:border-[var(--ember)] outline-none py-2 text-base resize-none placeholder:text-[var(--ink-dim)]/60 transition-colors"
          />
          <div className="flex items-center justify-between pt-2">
            <span className="font-mono text-xs text-[var(--ink-dim)]">
              {text.length}/280
            </span>
            <button
              type="submit"
              disabled={!text.trim() || submitting}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--ember)]/40 hover:border-[var(--ember)] hover:bg-[var(--ember)]/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm"
            >
              <span>{submitting ? 'Transmitting' : 'Transmit'}</span>
              <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-3">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--ink-dim)] uppercase tracking-[0.3em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--aurora)] animate-pulse-soft" />
            <span>Live · Receiving</span>
          </div>
          <span className="font-mono text-xs text-[var(--ink-dim)]">{thoughts.length} signals</span>
        </div>

        <div className="space-y-px relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          {loading && (
            <div className="text-[var(--ink-dim)] text-sm font-mono pl-6">Listening to the void...</div>
          )}

          {!loading && thoughts.length === 0 && (
            <div className="pl-6 py-8">
              <p className="text-[var(--ink-dim)] text-sm italic">
                The receiver is silent. Be the first to transmit.
              </p>
            </div>
          )}

          {thoughts.map((t, i) => (
            <article
              key={t.id}
              className="relative pl-6 pr-2 py-5 border-b border-white/5 group hover:bg-white/[0.02] transition-colors animate-rise"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute left-0 top-7 w-2 h-2 -translate-x-1/2 rounded-full bg-[var(--ember)] shadow-[0_0_8px_var(--ember)] group-hover:scale-150 transition-transform" />
              <p className="text-[var(--ink)] text-base leading-relaxed text-pretty mb-3">
                &ldquo;{t.thought}&rdquo;
              </p>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)]">
                <span>— {t.author}</span>
                <div className="flex items-center gap-4">
                  <span>{t.coordinate}</span>
                  <span className="text-[var(--ember)]/80">{timeAgo(t.created_at)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
