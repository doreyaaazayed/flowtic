import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'Home',        href: '/' },
  { label: 'Events',      href: '/events' },
  { label: 'White Market', href: '/market' },
  { label: 'Contact',     href: '#contact' },
];
const categories = ['Concerts & Music', 'Sports Events', 'Art & Culture', 'Comedy Shows', 'Festivals'];
const support    = ['Help Center', 'Refund Policy', 'Privacy Policy', 'Terms of Service', 'List Your Event'];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#040609', borderTop: '1px solid rgba(6,182,212,0.06)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.15), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 no-underline mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-extrabold"
                style={{ background: 'linear-gradient(135deg,#06b6d4,#6366f1)', color: '#fff' }}>
                EG
              </div>
              <span className="text-base font-bold text-white">
                Event<span style={{ color: '#22d3ee' }}>EG</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#475569' }}>
              Egypt's premier event ticketing platform. Buy, sell, and discover the best
              events across all Egyptian cities.
            </p>
            <div className="flex gap-1.5">
              {['FB', 'IG', 'TW', 'WA', 'YT'].map(label => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-semibold no-underline transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: 'rgba(255,255,255,0.03)', color: '#64748b' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.08)'; e.currentTarget.style.color = '#22d3ee'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = '#64748b'; }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="list-none flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  {href.startsWith('/') ? (
                    <Link to={href} className="text-xs no-underline transition-colors duration-200" style={{ color: '#475569' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#22d3ee'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}>{label}</Link>
                  ) : (
                    <a href={href} className="text-xs no-underline transition-colors duration-200" style={{ color: '#475569' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#22d3ee'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}>{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wider">Categories</h4>
            <ul className="list-none flex flex-col gap-2.5">
              {categories.map(item => (
                <li key={item}>
                  <a href="#" className="text-xs no-underline transition-colors duration-200" style={{ color: '#475569' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#22d3ee'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wider">Support</h4>
            <ul className="list-none flex flex-col gap-2.5">
              {support.map(item => (
                <li key={item}>
                  <a href="#" className="text-xs no-underline transition-colors duration-200" style={{ color: '#475569' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#22d3ee'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(6,182,212,0.05)' }}>
          <p className="text-[11px]" style={{ color: '#334155' }}>
            © 2026 <span style={{ color: '#22d3ee' }}>EventEG</span>. All rights reserved. Made in Egypt.
          </p>
          <div className="flex items-center gap-5 text-[11px]" style={{ color: '#334155' }}>
            <span>SSL Secured</span>
            <span>Verified Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
