import { useEffect, useRef } from 'react';

const features = [
  { icon: '⚡', text: 'Instant e-ticket delivery to your email & phone' },
  { icon: '🔒', text: 'Secure payment via Visa, MasterCard & Vodafone Cash' },
  { icon: '📍', text: 'Events in Cairo, Alexandria, Sharm El-Sheikh & more' },
  { icon: '🎧', text: '24/7 Arabic & English customer support' },
  { icon: '✅', text: '100% authentic tickets with QR verification' },
];

const stats = [
  { value: '4.9',  label: 'App Rating',     color: '#22d3ee', suffix: '★' },
  { value: '2M+',  label: 'Tickets Sold',   color: '#818cf8' },
  { value: '500+', label: 'Monthly Events',  color: '#fb7185' },
  { value: '27',   label: 'Cities Covered',  color: '#34d399' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 },
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg, #0c1017 0%, #07090f 50%, #0c1017 100%)' }}
    >
      <div className="section-glow" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', color: '#22d3ee' }}>
            About Us
          </span>
          <h2 className="font-extrabold mb-5 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Your Gateway to <span className="gradient-cyan">Unforgettable Events</span>
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            EventEG is Egypt's leading online ticketing platform — connecting millions of
            fans with the events they love, across every city in Egypt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* LEFT: Stats card */}
          <div className="reveal">
            <div className="rounded-2xl p-7 mb-5 relative overflow-hidden gradient-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-extrabold shrink-0"
                  style={{ background: 'linear-gradient(135deg,#06b6d4,#6366f1)', color: '#fff' }}>
                  EG
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Egypt's Premier Ticketing</h3>
                  <p className="text-xs" style={{ color: '#64748b' }}>Trusted by millions since 2020</p>
                </div>
              </div>

              <p className="leading-relaxed mb-7 text-sm" style={{ color: '#94a3b8' }}>
                We connect event organizers with attendees across the entire Egyptian market,
                offering seamless ticketing solutions for all types of events — big or small.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {stats.map(({ value, label, color, suffix }) => (
                  <div key={label} className="rounded-xl p-4 text-center"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                    <div className="text-xl font-bold mb-0.5" style={{ color }}>{value}{suffix}</div>
                    <div className="text-[11px]" style={{ color: '#64748b' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-5 py-3"
              style={{ background: 'rgba(6,182,212,0.04)', border: '1px solid rgba(6,182,212,0.08)' }}>
              <span className="text-lg">🏆</span>
              <div>
                <p className="text-sm font-semibold text-white">Egypt's Most Trusted Platform</p>
                <p className="text-[11px]" style={{ color: '#64748b' }}>Recognized by 50,000+ satisfied customers</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Features */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <h3 className="text-lg font-bold text-white mb-2">Why Choose EventEG?</h3>
            <p className="mb-7 text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
              We make buying event tickets fast, safe, and enjoyable for everyone in Egypt.
            </p>

            <div className="flex flex-col gap-3">
              {features.map(({ icon, text }, i) => (
                <div key={text}
                  className="flex items-start gap-3.5 rounded-xl p-4 transition-all duration-300 cursor-default"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    transitionDelay: `${i * 0.05}s`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(6,182,212,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(6,182,212,0.12)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                  }}
                >
                  <span className="text-lg shrink-0 mt-0.5">{icon}</span>
                  <span className="text-sm leading-relaxed" style={{ color: '#cbd5e1' }}>{text}</span>
                </div>
              ))}
            </div>

            <a href="#tickets"
              className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl font-semibold text-sm no-underline transition-all duration-300"
              style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 25px rgba(6,182,212,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Buy Tickets Now
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
