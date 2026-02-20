import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV = [
  { label: 'Home',          href: '/',        exact: true  },
  { label: 'Events',        href: '/events',  exact: false },
  { label: 'White Market',  href: '/market',  exact: false },
  { label: 'Food & Drinks', href: '/food',    exact: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const isActive = ({ href, exact }) =>
    exact ? location.pathname === href : location.pathname.startsWith(href);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: '0 5%',
        height: scrolled ? '60px' : '72px',
        background: scrolled ? 'rgba(7,9,15,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(1.6)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(6,182,212,0.06)' : 'none',
      }}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto h-full">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 no-underline shrink-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-sm"
            style={{ background: 'linear-gradient(135deg,#06b6d4,#6366f1)', color: '#fff' }}>
            EG
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Event<span style={{ color: '#22d3ee' }}>EG</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-0.5 list-none m-0 p-0">
          {NAV.map(link => {
            const active = isActive(link);
            return (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="relative block px-4 py-2 rounded-lg text-[13px] font-medium no-underline transition-all duration-200"
                  style={{
                    color: active ? '#22d3ee' : '#94a3b8',
                    background: active ? 'rgba(6,182,212,0.08)' : 'transparent',
                  }}
                  onMouseEnter={e => {
                    if (!active) { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }
                  }}
                  onMouseLeave={e => {
                    if (!active) { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <Link to="/dashboard"
            className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-medium no-underline transition-all duration-200"
            style={{ color: '#94a3b8', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
          >
            Dashboard
          </Link>
          <Link to="/admin"
            className="hidden lg:inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-medium no-underline transition-all duration-200"
            style={{ color: '#818cf8', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.1)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.06)'; }}
          >
            Admin
          </Link>
          <Link to="/login"
            className="hidden md:inline-flex items-center px-5 py-2 rounded-lg text-xs font-semibold no-underline transition-all duration-300"
            style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 24px rgba(6,182,212,0.35)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Sign In
          </Link>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
            aria-label="Menu">
            <span className={`block w-5 h-[1.5px] transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} style={{ background: '#94a3b8' }} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} style={{ background: '#94a3b8' }} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} style={{ background: '#94a3b8' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? '400px' : '0', opacity: menuOpen ? 1 : 0 }}>
        <div className="pt-2 pb-5 flex flex-col gap-0.5"
          style={{ borderTop: '1px solid rgba(6,182,212,0.06)' }}>
          {NAV.map(link => (
            <Link key={link.label} to={link.href}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors"
              style={{ color: isActive(link) ? '#22d3ee' : '#94a3b8' }}>
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-3 px-4">
            <Link to="/dashboard" className="flex-1 text-center py-2.5 rounded-lg text-xs font-medium no-underline"
              style={{ color: '#94a3b8', border: '1px solid rgba(255,255,255,0.06)' }}>Dashboard</Link>
            <Link to="/login" className="flex-1 text-center py-2.5 rounded-lg text-xs font-semibold no-underline"
              style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}>Sign In</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
