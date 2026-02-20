import { useEffect, useRef } from 'react';

const aiFeatures = [
  {
    icon: '🧬',
    color: '#818cf8',
    title: 'Face ID Secure Entry',
    tag: 'Powered by AI',
    points: [
      'Register your face once — enter any event instantly',
      'Sub-second verification at entry gates',
      'Works in all lighting conditions',
      'Fully encrypted, GDPR compliant biometric data',
    ],
  },
  {
    icon: '🚪',
    color: '#22d3ee',
    title: 'Smart Entrance Division',
    tag: 'Crowd AI',
    points: [
      'AI analyses crowd density in real-time',
      'Dynamically assigns optimal entrance gates',
      'Reduces entry wait times by up to 70%',
      'Personalised entry instructions via SMS/app',
    ],
  },
  {
    icon: '✨',
    color: '#fb7185',
    title: 'AI Event Recommendations',
    tag: 'Personalisation',
    points: [
      'Learns your music, sports, and culture preferences',
      'Recommends events before they sell out',
      'Location-aware suggestions across 27 cities',
      'Collaborative filtering with similar users',
    ],
  },
];

export default function AIFeaturesSection() {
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
    <section id="ai-features" ref={ref} className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg,#0c1017 0%,#07090f 100%)' }}>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full"
          style={{ background: 'radial-gradient(circle,rgba(99,102,241,0.04),transparent 70%)' }} />
      </div>
      <div className="section-glow" style={{ background: 'linear-gradient(90deg,transparent,rgba(99,102,241,0.25),transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', color: '#818cf8' }}>
            AI-Powered
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Next-Gen Technology <span className="gradient-indigo">Built In</span>
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            We don't just sell tickets — we reinvent the entire event experience
            using cutting-edge artificial intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {aiFeatures.map(({ icon, color, title, tag, points }, i) => (
            <div key={title}
              className="reveal rounded-2xl p-6 flex flex-col relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${color}15`,
                transitionDelay: `${i * 0.1}s`,
              }}>
              <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: `radial-gradient(circle, ${color}10, transparent 70%)` }} />

              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ background: `${color}0a`, border: `1px solid ${color}18` }}>
                {icon}
              </div>

              <span className="inline-block self-start px-2.5 py-0.5 rounded-md text-[10px] font-semibold mb-3 uppercase tracking-wider"
                style={{ background: `${color}0a`, color }}>
                {tag}
              </span>

              <h3 className="text-lg font-bold text-white mb-4">{title}</h3>

              <ul className="flex flex-col gap-2.5 mt-auto">
                {points.map(p => (
                  <li key={p} className="flex items-start gap-2.5 text-sm" style={{ color: '#94a3b8' }}>
                    <span className="shrink-0 mt-0.5 text-xs" style={{ color }}>●</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-14 reveal" style={{ transitionDelay: '0.3s' }}>
          {[
            { n: '0.3s',  l: 'Avg. Face ID Scan',     c: '#818cf8' },
            { n: '70%',   l: 'Faster Entry Time',      c: '#22d3ee' },
            { n: '99.8%', l: 'Recognition Accuracy',   c: '#fb7185' },
            { n: '27',    l: 'Cities with AI Enabled',  c: '#34d399' },
          ].map(({ n, l, c }) => (
            <div key={l} className="rounded-xl p-4 text-center"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="text-xl font-bold mb-0.5" style={{ color: c }}>{n}</div>
              <div className="text-[11px]" style={{ color: '#64748b' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
