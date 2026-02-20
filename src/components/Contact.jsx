import { useEffect, useRef, useState } from 'react';

const info = [
  { icon: '📞', label: 'Phone / WhatsApp', value: '+20 100 123 4567', color: '#34d399' },
  { icon: '📧', label: 'Email',            value: 'support@eventeg.com', color: '#22d3ee' },
  { icon: '📍', label: 'Office',           value: 'Maadi, Cairo, Egypt', color: '#fb7185' },
  { icon: '🕐', label: 'Working Hours',    value: 'Sat – Thu: 9AM – 10PM', color: '#818cf8' },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 },
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); e.target.reset(); }, 3000);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '10px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.05)',
    color: '#f1f5f9',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
  };

  const handleFocus = (e) => { e.target.style.borderColor = 'rgba(6,182,212,0.3)'; e.target.style.background = 'rgba(6,182,212,0.03)'; };
  const handleBlur  = (e) => { e.target.style.borderColor = 'rgba(255,255,255,0.05)'; e.target.style.background = 'rgba(255,255,255,0.03)'; };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg, #07090f 0%, #0c1017 100%)' }}
    >
      <div className="section-glow" style={{ background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.25), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', color: '#22d3ee' }}>
            Contact Us
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Get In <span className="gradient-cyan">Touch</span>
          </h2>
          <p className="max-w-xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            Have questions about your tickets or events? We're here to help 24/7.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info side */}
          <div className="reveal flex flex-col gap-3">
            {info.map(({ icon, label, value, color }) => (
              <div key={label}
                className="flex items-center gap-4 rounded-xl p-4 transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { e.currentTarget.style.background = `${color}06`; e.currentTarget.style.borderColor = `${color}15`; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; }}
              >
                <div className="w-11 h-11 rounded-lg flex items-center justify-center text-lg shrink-0"
                  style={{ background: `${color}0a`, border: `1px solid ${color}15` }}>
                  {icon}
                </div>
                <div>
                  <div className="text-[11px] font-medium mb-0.5" style={{ color }}>{label}</div>
                  <div className="font-medium text-sm text-white">{value}</div>
                </div>
              </div>
            ))}

            <div className="rounded-xl p-5 mt-1"
              style={{ background: 'rgba(6,182,212,0.03)', border: '1px solid rgba(6,182,212,0.08)' }}>
              <p className="text-sm font-medium text-white mb-3">Follow Us</p>
              <div className="flex gap-2">
                {['FB', 'IG', 'TW', 'WA', 'YT'].map(label => (
                  <button key={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-semibold transition-all duration-200 cursor-pointer border-0 hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.04)', color: '#94a3b8' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.1)'; e.currentTarget.style.color = '#22d3ee'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#94a3b8'; }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="reveal rounded-2xl p-7"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', transitionDelay: '0.15s' }}>
            <h3 className="text-lg font-semibold text-white mb-1.5">Send a Message</h3>
            <p className="text-sm mb-6" style={{ color: '#64748b' }}>We'll get back to you within 24 hours.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] mb-1.5 font-medium" style={{ color: '#64748b' }}>First Name</label>
                  <input type="text" placeholder="Ahmed" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} required />
                </div>
                <div>
                  <label className="block text-[11px] mb-1.5 font-medium" style={{ color: '#64748b' }}>Last Name</label>
                  <input type="text" placeholder="Mohamed" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} required />
                </div>
              </div>
              <div>
                <label className="block text-[11px] mb-1.5 font-medium" style={{ color: '#64748b' }}>Email Address</label>
                <input type="email" placeholder="ahmed@example.com" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} required />
              </div>
              <div>
                <label className="block text-[11px] mb-1.5 font-medium" style={{ color: '#64748b' }}>Subject</label>
                <input type="text" placeholder="How can we help?" style={inputStyle} onFocus={handleFocus} onBlur={handleBlur} required />
              </div>
              <div>
                <label className="block text-[11px] mb-1.5 font-medium" style={{ color: '#64748b' }}>Message</label>
                <textarea rows={4} placeholder="Write your message here..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                  onFocus={handleFocus} onBlur={handleBlur} required />
              </div>
              <button type="submit"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 border-0 cursor-pointer"
                style={{
                  background: sent ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#06b6d4,#0891b2)',
                  color: '#fff',
                }}
                onMouseEnter={e => { if (!sent) e.currentTarget.style.boxShadow = '0 10px 25px rgba(6,182,212,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
              >
                {sent ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
