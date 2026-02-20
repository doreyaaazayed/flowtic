import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🎟️', color: '#22d3ee', bg: 'rgba(6,182,212,0.06)', border: 'rgba(6,182,212,0.12)',
    title: 'Smart Ticket Booking',
    desc: 'Buy tickets instantly with multiple payment options — Visa, Vodafone Cash, and more.',
    link: '/events',
  },
  {
    icon: '🤖', color: '#818cf8', bg: 'rgba(99,102,241,0.06)', border: 'rgba(99,102,241,0.12)',
    title: 'AI Face ID Entry',
    desc: 'Skip the queue with AI-powered face recognition. Secure, fast, and contactless.',
    link: '#ai-features',
  },
  {
    icon: '🔄', color: '#34d399', bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.12)',
    title: 'White Market Resale',
    desc: 'Can\'t attend? Resell your ticket safely on our verified marketplace.',
    link: '/market',
  },
  {
    icon: '🍕', color: '#fb7185', bg: 'rgba(244,63,94,0.06)', border: 'rgba(244,63,94,0.12)',
    title: 'Food & Beverage',
    desc: 'Order food and drinks directly from the event. Pickup or delivery to your seat.',
    link: '/food',
  },
  {
    icon: '📊', color: '#60a5fa', bg: 'rgba(59,130,246,0.06)', border: 'rgba(59,130,246,0.12)',
    title: 'Real-time Analytics',
    desc: 'Event creators get live dashboards: ticket sales, demographics, and revenue.',
    link: '/admin',
  },
  {
    icon: '🗺️', color: '#fbbf24', bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.12)',
    title: 'Interactive Venue Map',
    desc: 'Explore venues with AI-optimised entrance maps to reduce crowd bottlenecks.',
    link: '#ai-features',
  },
];

export default function FeaturesSection() {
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
    <section ref={ref} id="features" className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg,#07090f 0%,#0c1017 100%)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg,transparent,rgba(6,182,212,0.25),transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', color: '#22d3ee' }}>
            Platform Features
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Everything You Need in <span className="gradient-cyan">One Platform</span>
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            EventEG combines cutting-edge AI technology with seamless event management
            to create Egypt's most comprehensive event ecosystem.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon, color, bg, border, title, desc, link }, i) => (
            <Link
              key={title}
              to={link.startsWith('/') ? link : '#'}
              onClick={!link.startsWith('/') ? e => { e.preventDefault(); document.querySelector(link)?.scrollIntoView({ behavior: 'smooth' }); } : undefined}
              className="reveal rounded-2xl p-6 no-underline group transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
                transitionDelay: `${i * 0.06}s`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = bg;
                e.currentTarget.style.borderColor = border;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: bg, border: `1px solid ${border}` }}>
                {icon}
              </div>
              <h3 className="font-semibold text-white text-[15px] mb-2">{title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#94a3b8' }}>{desc}</p>
              <span className="text-xs font-medium flex items-center gap-1 transition-all duration-200 group-hover:gap-2"
                style={{ color }}>
                Learn more
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
