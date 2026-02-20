import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const steps = [
  { n: '01', t: 'Create Your Event', d: 'Fill in event details, upload artwork, set ticket tiers and pricing in minutes.' },
  { n: '02', t: 'Publish & Sell', d: 'Go live instantly. EventEG handles payments, fraud detection, and ticket delivery.' },
  { n: '03', t: 'Track & Optimise', d: 'Real-time dashboard with revenue, demographics, and AI-powered insights.' },
];

export default function ForCreators() {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible'); }),
      { threshold: 0.1 },
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="creators" ref={ref} className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(160deg,#07090f 0%,#0e1025 50%,#07090f 100%)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg,transparent,rgba(99,102,241,0.25),transparent)' }} />

      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(99,102,241,0.04) 0%, transparent 60%)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', color: '#818cf8' }}>
            For Event Creators
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Build, Launch & Grow <span className="gradient-indigo">Your Events</span>
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            Whether you're an independent organiser or a major promoter, EventEG gives you
            all the tools to create unforgettable events and maximise revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {steps.map(({ n, t, d }, i) => (
            <div key={n}
              className="reveal rounded-2xl p-6 relative"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(99,102,241,0.08)',
                transitionDelay: `${i * 0.1}s`,
              }}>
              <div className="text-4xl font-extrabold mb-3 select-none" style={{ color: 'rgba(99,102,241,0.15)' }}>
                {n}
              </div>
              <h3 className="font-semibold text-white text-base mb-2">{t}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{d}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-8 md:p-10 reveal grid md:grid-cols-2 gap-10 items-center"
          style={{ background: 'rgba(99,102,241,0.04)', border: '1px solid rgba(99,102,241,0.1)' }}>
          <div>
            <h3 className="text-xl font-bold text-white mb-3">
              Join 1,200+ Event Creators <span className="gradient-cyan">on EventEG</span>
            </h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#94a3b8' }}>
              From Cairo jazz nights to Sharm El-Sheikh beach festivals — our platform handles
              everything so you can focus on the experience.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm no-underline transition-all duration-300"
                style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 25px rgba(6,182,212,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Start Creating
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <Link to="/admin"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm no-underline transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#e2e8f0' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              >
                View Demo
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { n: '1,200+', l: 'Active Creators',   c: '#818cf8' },
              { n: '2M+',    l: 'Tickets Sold',       c: '#22d3ee' },
              { n: '0%',     l: 'Platform Setup Fee', c: '#34d399' },
              { n: '98%',    l: 'Payout Success',     c: '#fb7185' },
            ].map(({ n, l, c }) => (
              <div key={l} className="rounded-xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="text-lg font-bold mb-0.5" style={{ color: c }}>{n}</div>
                <div className="text-[11px]" style={{ color: '#64748b' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
