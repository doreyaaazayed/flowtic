import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const listings = [
  { event: 'Cairo Jazz Festival 2026', original: 250, resale: 220, seller: 'Ahmed M.', verified: true, badge: 'Below Market' },
  { event: 'Al-Ahly vs Zamalek',       original: 350, resale: 390, seller: 'Sara K.',  verified: true, badge: 'Hot Ticket'  },
  { event: 'GEM Heritage Exhibition',  original: 150, resale: 140, seller: 'Omar F.',  verified: true, badge: 'Last 2'      },
];

export default function WhiteMarketSection() {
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
    <section id="white-market" ref={ref} className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg,#07090f 0%,#0c1017 100%)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg,transparent,rgba(16,185,129,0.25),transparent)' }} />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* LEFT */}
        <div className="reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', color: '#34d399' }}>
            White Market
          </span>
          <h2 className="font-extrabold mb-5 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Can't Attend? <span style={{ background: 'linear-gradient(135deg,#10b981,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Resell Safely</span>
          </h2>
          <p className="leading-relaxed mb-8" style={{ color: '#94a3b8' }}>
            Our verified resale marketplace lets you sell or buy tickets at fair prices —
            no fake tickets, no scams. Every listing is identity-verified and protected.
          </p>
          <div className="flex flex-col gap-3 mb-8">
            {[
              { icon: '🔒', t: 'Verified Identity', d: 'Every seller is ID-verified before listing' },
              { icon: '💳', t: 'Secure Escrow', d: 'Funds held until the ticket is confirmed valid' },
              { icon: '🤖', t: 'AI Fraud Detection', d: 'Machine learning flags suspicious listings' },
              { icon: '↩️', t: 'Buyer Protection', d: 'Full refund if the event is cancelled' },
            ].map(({ icon, t, d }) => (
              <div key={t} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0"
                  style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.1)' }}>
                  {icon}
                </div>
                <div>
                  <p className="font-medium text-sm text-white">{t}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>{d}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/market"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm no-underline transition-all duration-300"
            style={{ background: 'linear-gradient(135deg,#10b981,#059669)', color: '#fff' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 25px rgba(16,185,129,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Browse White Market
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>

        {/* RIGHT */}
        <div className="reveal flex flex-col gap-3" style={{ transitionDelay: '0.15s' }}>
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-white text-sm">Live Listings</h3>
            <span className="text-[11px] px-2.5 py-1 rounded-md font-medium"
              style={{ background: 'rgba(16,185,129,0.06)', color: '#34d399', border: '1px solid rgba(16,185,129,0.1)' }}>
              {listings.length} Available
            </span>
          </div>
          {listings.map(({ event, original, resale, seller, verified, badge }) => {
            const below = resale < original;
            return (
              <div key={event}
                className="rounded-xl p-4 transition-all duration-300 cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.15)'; e.currentTarget.style.background = 'rgba(16,185,129,0.03)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="font-medium text-sm text-white mb-1">{event}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color: '#64748b' }}>by {seller}</span>
                      {verified && <span className="text-[10px] px-2 py-0.5 rounded-md font-medium" style={{ background: 'rgba(16,185,129,0.06)', color: '#34d399' }}>Verified</span>}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-base" style={{ color: below ? '#34d399' : '#fb7185' }}>{resale} EGP</div>
                    <div className="text-[11px] line-through" style={{ color: '#475569' }}>{original} EGP</div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-md font-medium"
                    style={{ background: below ? 'rgba(16,185,129,0.06)' : 'rgba(244,63,94,0.06)', color: below ? '#34d399' : '#fb7185' }}>
                    {badge}
                  </span>
                  <button className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border-0 cursor-pointer transition-all duration-200 hover:scale-105"
                    style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}>
                    Buy Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
