import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const events = [
  {
    gradient: 'linear-gradient(135deg,#0e7490,#06b6d4)',
    badge: 'Hot',
    badgeBg: 'rgba(244,63,94,0.85)',
    category: 'Music & Concert',
    title: 'Cairo Jazz Festival 2026',
    date: 'March 15, 2026',
    location: 'Cairo Opera House',
    seats: '2,500 Seats',
    price: '250 EGP',
    available: true,
  },
  {
    gradient: 'linear-gradient(135deg,#047857,#10b981)',
    badge: 'Popular',
    badgeBg: 'rgba(16,185,129,0.85)',
    category: 'Sports',
    title: 'Al-Ahly vs Zamalek',
    date: 'Feb 28, 2026',
    location: 'Cairo International Stadium',
    seats: '500 Seats',
    price: '350 EGP',
    available: true,
  },
  {
    gradient: 'linear-gradient(135deg,#4338ca,#6366f1)',
    badge: 'New',
    badgeBg: 'rgba(99,102,241,0.85)',
    category: 'Art & Culture',
    title: 'Pharaonic Heritage Exhibition',
    date: 'Mar 1 – Apr 30, 2026',
    location: 'Grand Egyptian Museum',
    seats: 'Open Entry',
    price: '150 EGP',
    available: true,
  },
  {
    gradient: 'linear-gradient(135deg,#9f1239,#f43f5e)',
    badge: 'Few Left',
    badgeBg: 'rgba(244,63,94,0.85)',
    category: 'Comedy Night',
    title: 'Stand-Up Night — Cairo Edition',
    date: 'March 8, 2026',
    location: 'El Sawy Culturewheel',
    seats: '50 Seats Left',
    price: '200 EGP',
    available: false,
  },
];

export default function Tickets() {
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
    <section id="tickets" ref={sectionRef} className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg, #0c1017 0%, #07090f 100%)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.2), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', color: '#818cf8' }}>
            Featured Events
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Upcoming Events & <span className="gradient-indigo">Tickets</span>
          </h2>
          <p className="max-w-xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            Discover the hottest events happening across Egypt. Book your tickets before they sell out.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {events.map((ev, i) => (
            <div key={ev.title}
              className="reveal rounded-2xl overflow-hidden flex flex-col cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                transitionDelay: `${i * 0.08}s`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)';
                e.currentTarget.style.borderColor = 'rgba(6,182,212,0.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
              }}
            >
              <div className="relative h-44 flex items-center justify-center overflow-hidden"
                style={{ background: ev.gradient }}>
                <div className="absolute inset-0 opacity-20"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 60%)' }} />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-semibold text-white"
                  style={{ background: ev.badgeBg, backdropFilter: 'blur(4px)' }}>
                  {ev.badge}
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-medium"
                  style={{ background: 'rgba(0,0,0,0.45)', color: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(4px)' }}>
                  {ev.category}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-5">
                <h3 className="font-semibold text-sm leading-snug text-white mb-4" style={{ minHeight: '2.5rem' }}>
                  {ev.title}
                </h3>

                <div className="flex flex-col gap-2 mb-5 flex-1">
                  {[
                    { icon: '📅', val: ev.date },
                    { icon: '📍', val: ev.location },
                    { icon: '👥', val: ev.seats },
                  ].map(({ icon, val }) => (
                    <div key={val} className="flex items-start gap-2 text-xs" style={{ color: '#64748b' }}>
                      <span className="shrink-0 mt-0.5">{icon}</span>
                      <span>{val}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-4" style={{ borderTop: '1px dashed rgba(255,255,255,0.06)' }} />

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-base font-bold gradient-cyan">{ev.price}</div>
                    <div className="text-[10px]" style={{ color: '#64748b' }}>per person</div>
                  </div>
                  <button
                    className="px-4 py-2 rounded-lg text-xs font-semibold border-0 cursor-pointer transition-all duration-200 hover:scale-105"
                    style={{
                      background: ev.available ? 'linear-gradient(135deg,#06b6d4,#0891b2)' : 'rgba(255,255,255,0.06)',
                      color: ev.available ? '#fff' : '#94a3b8',
                    }}
                  >
                    {ev.available ? 'Buy Now' : 'Waitlist'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 reveal" style={{ transitionDelay: '0.3s' }}>
          <Link to="/events"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-medium text-sm no-underline transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: '#e2e8f0' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.06)'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
          >
            View All Events
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
