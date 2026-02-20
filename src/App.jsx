import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage     from './pages/LandingPage';
import Login           from './pages/Login';
import Signup          from './pages/Signup';
import Events          from './pages/Events';
import EventDetail     from './pages/EventDetail';
import WhiteMarket     from './pages/WhiteMarket';
import Dashboard       from './pages/Dashboard';
import AdminDashboard  from './pages/AdminDashboard';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function FoodPage() {
  return (
    <div style={{ paddingTop: '100px' }}>
      <section className="py-20 px-[5%]" style={{ background: 'linear-gradient(135deg,#07090f,#0c1017)' }}>
        <div className="max-w-6xl mx-auto text-center mb-16">
          <span className="badge mb-6"
            style={{ background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.15)', color: '#fb7185' }}>
            Food & Beverages
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Order Food & Drinks <span className="gradient-rose">Right From Your Seat</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#94a3b8' }}>
            Skip the queues! Browse menus, place orders, and get notified when your food is ready.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            {[
              { icon: '📱', title: 'Order from your phone', desc: 'Browse the full venue menu and order in seconds', color: '#fb7185' },
              { icon: '⚡', title: 'Express pickup', desc: 'Skip the line with a dedicated express counter', color: '#22d3ee' },
              { icon: '💳', title: 'Cashless payment', desc: 'Pay securely via card, wallet, or EventEG credits', color: '#818cf8' },
              { icon: '🤖', title: 'AI recommendations', desc: 'Get personalized suggestions based on weather & preferences', color: '#34d399' },
            ].map((item, i) => (
              <div key={i} className="flex gap-3.5 p-4 rounded-xl transition-all duration-300 cursor-default"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${item.color}20`; e.currentTarget.style.background = `${item.color}06`; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
                  style={{ background: `${item.color}0a`, border: `1px solid ${item.color}15` }}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-0.5">{item.title}</h4>
                  <p className="text-xs" style={{ color: '#64748b' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h3 className="text-white font-semibold text-base mb-4">Popular Items</h3>
            <div className="space-y-2">
              {[
                { name: 'Classic Burger', price: 85, cat: '🍔' },
                { name: 'Margherita Pizza', price: 120, cat: '🍕' },
                { name: 'Caesar Salad', price: 65, cat: '🥗' },
                { name: 'Iced Latte', price: 45, cat: '☕' },
                { name: 'Fresh Juice', price: 35, cat: '🧃' },
                { name: 'Nachos Platter', price: 95, cat: '🌮' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{item.cat}</span>
                    <span className="text-white text-sm font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold" style={{ color: '#fb7185' }}>{item.price} EGP</span>
                </div>
              ))}
            </div>
            <p className="text-center text-xs mt-4" style={{ color: '#475569' }}>
              Full menu available at event venues
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function PageShell({ children }) {
  return (
    <div style={{ background: '#07090f', minHeight: '100vh' }}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Routes>
        <Route path="/"           element={<LandingPage />} />
        <Route path="/login"      element={<Login />} />
        <Route path="/signup"     element={<Signup />} />
        <Route path="/events"     element={<PageShell><Events /></PageShell>} />
        <Route path="/events/:id" element={<PageShell><EventDetail /></PageShell>} />
        <Route path="/market"     element={<PageShell><WhiteMarket /></PageShell>} />
        <Route path="/food"       element={<PageShell><FoodPage /></PageShell>} />
        <Route path="/dashboard"  element={<PageShell><Dashboard /></PageShell>} />
        <Route path="/admin"      element={<PageShell><AdminDashboard /></PageShell>} />
      </Routes>
    </BrowserRouter>
  );
}
