import { useState } from 'react';
import { Link }     from 'react-router-dom';

const MY_TICKETS = [
  { id:1, event:'Cairo Jazz Festival 2026', date:'Mar 15, 2026', tier:'General',   loc:'Cairo Opera House',     price:250, status:'upcoming', qr:'QR-JZ-2026-001' },
  { id:2, event:'Al-Ahly vs Zamalek',       date:'Feb 28, 2026', tier:'East Stand', loc:'Cairo Int. Stadium',   price:350, status:'upcoming', qr:'QR-AHZ-2026-042' },
  { id:3, event:'GEM Heritage Exhibition',  date:'Past',          tier:'Adult',      loc:'Grand Egyptian Museum', price:150, status:'used',     qr:'QR-GEM-2026-018' },
];

const FOOD_ORDERS = [
  { id:1, event:'Al-Ahly vs Zamalek', items:['🍔 Classic Burger','🥤 Fresh Juice'], total:130, status:'Confirmed', eta:'Ready at gate entry' },
  { id:2, event:'Cairo Jazz Festival', items:['☕ Cappuccino','🍰 Chocolate Slice'], total:120, status:'Delivered', eta:'Delivered' },
];

const TABS = [
  { key:'tickets',  icon:'🎟️', label:'My Tickets'   },
  { key:'food',     icon:'🍕', label:'Food Orders'   },
  { key:'watchlist',icon:'👀', label:'Watchlist'     },
  { key:'profile',  icon:'👤', label:'Profile'       },
];

export default function Dashboard() {
  const [tab, setTab] = useState('tickets');

  return (
    <div className="min-h-screen" style={{ background: '#04081a' }}>

      {/* Header */}
      <div className="pt-24 pb-8 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#08002e,#0d0040,#04081a)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(124,58,237,0.15),transparent 60%)' }} />
        <div className="relative max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black"
              style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>A</div>
            <div>
              <h1 className="font-black text-white text-xl">Welcome, Ahmed 👋</h1>
              <p className="text-sm text-[#6070a0]">ahmed@example.com · Member since 2024</p>
            </div>
          </div>
          <Link to="/" className="px-4 py-2 rounded-full text-sm no-underline transition-all hover:-translate-x-1"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}>
            ← Home
          </Link>
        </div>

        {/* Quick stats */}
        <div className="relative max-w-5xl mx-auto mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { n:'3',   l:'Total Tickets', c:'#ffd700' },
            { n:'2',   l:'Upcoming',      c:'#8b5cf6' },
            { n:'850', l:'EGP Spent',     c:'#3b82f6' },
            { n:'4.9', l:'Avg Rating',    c:'#10b981' },
          ].map(({ n, l, c }) => (
            <div key={l} className="rounded-2xl p-4 text-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${c}25` }}>
              <div className="text-xl font-black mb-0.5" style={{ color: c }}>{n}</div>
              <div className="text-xs text-[#5a6080]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24 pt-8">
        {/* Tab nav */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl w-fit" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {TABS.map(({ key, icon, label }) => (
            <button key={key} onClick={() => setTab(key)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border-0 cursor-pointer transition-all duration-200"
              style={{
                background: tab === key ? 'linear-gradient(135deg,#ffd700,#ff8c00)' : 'transparent',
                color:      tab === key ? '#0a0e27' : '#8090b0',
              }}>
              <span>{icon}</span> {label}
            </button>
          ))}
        </div>

        {/* TICKETS tab */}
        {tab === 'tickets' && (
          <div className="flex flex-col gap-5">
            {MY_TICKETS.map(({ id, event, date, tier, loc, price, status, qr }) => (
              <div key={id} className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-white">{event}</h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase"
                        style={{ background: status === 'upcoming' ? 'rgba(16,185,129,0.12)' : 'rgba(100,100,120,0.2)', color: status === 'upcoming' ? '#34d399' : '#6070a0' }}>
                        {status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-[#6070a0]">
                      <span>📅 {date}</span>
                      <span>🎟️ {tier}</span>
                      <span>📍 {loc}</span>
                      <span>💳 {price} EGP</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    {/* QR placeholder */}
                    <div className="w-20 h-20 rounded-xl flex items-center justify-center text-3xl"
                      style={{ background: status === 'upcoming' ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.05)', border: status === 'upcoming' ? '2px dashed rgba(255,215,0,0.4)' : '2px dashed rgba(255,255,255,0.1)' }}>
                      {status === 'upcoming' ? '📱' : '✅'}
                    </div>
                    <p className="text-[10px] text-[#5a6080]">{qr}</p>
                  </div>
                </div>

                {status === 'upcoming' && (
                  <div className="px-5 pb-4 flex flex-wrap gap-2">
                    <button className="px-4 py-1.5 rounded-xl text-xs font-semibold text-[#0a0e27] border-0 cursor-pointer hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>📱 View E-Ticket</button>
                    <Link to="/market" className="px-4 py-1.5 rounded-xl text-xs font-semibold no-underline hover:bg-white/10 transition-colors"
                      style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}>🔄 Resell Ticket</Link>
                    <Link to="/food" className="px-4 py-1.5 rounded-xl text-xs font-semibold no-underline hover:bg-amber-400/20 transition-colors"
                      style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.2)' }}>🍕 Order Food</Link>
                  </div>
                )}
              </div>
            ))}
            <Link to="/events"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white no-underline self-start transition-all hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255,255,255,0.15)' }}>
              🎟️ Browse More Events
            </Link>
          </div>
        )}

        {/* FOOD tab */}
        {tab === 'food' && (
          <div className="flex flex-col gap-4">
            {FOOD_ORDERS.map(({ id, event, items, total, status, eta }) => (
              <div key={id} className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-white mb-1">{event}</h3>
                    <div className="flex flex-wrap gap-2 mb-2">{items.map(i => <span key={i} className="text-sm text-[#8090b0]">{i}</span>)}</div>
                    <p className="text-xs text-[#5a6080]">{eta}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-black gradient-gold mb-1">{total} EGP</div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ background: status === 'Confirmed' ? 'rgba(16,185,129,0.12)' : 'rgba(100,100,120,0.2)', color: status === 'Confirmed' ? '#34d399' : '#8090b0' }}>
                      {status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/food" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-[#0a0e27] no-underline self-start hover:opacity-90 transition-all"
              style={{ background: 'linear-gradient(135deg,#f59e0b,#fbbf24)' }}>
              🍕 Order Again
            </Link>
          </div>
        )}

        {/* WATCHLIST tab */}
        {tab === 'watchlist' && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">👀</p>
            <h3 className="font-bold text-white text-xl mb-2">Your Watchlist is Empty</h3>
            <p className="text-[#6070a0] mb-6">Save events to your watchlist and get notified when tickets drop.</p>
            <Link to="/events" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-[#0a0e27] no-underline"
              style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>🎟️ Browse Events</Link>
          </div>
        )}

        {/* PROFILE tab */}
        {tab === 'profile' && (
          <div className="max-w-lg rounded-3xl p-8" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <h2 className="font-bold text-white text-xl mb-6">Profile Settings</h2>
            <div className="flex flex-col gap-4">
              {[
                { l:'Full Name',   v:'Ahmed Mohamed' },
                { l:'Email',       v:'ahmed@example.com' },
                { l:'Phone',       v:'+20 100 123 4567' },
                { l:'City',        v:'Cairo, Egypt' },
              ].map(({ l, v }) => (
                <div key={l}>
                  <label className="block text-xs font-semibold mb-2" style={{ color: '#6070a0' }}>{l}</label>
                  <input defaultValue={v} className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(255,215,0,0.5)'; }}
                    onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  />
                </div>
              ))}
              <button className="mt-2 py-3 rounded-2xl font-bold text-[#0a0e27] border-0 cursor-pointer hover:opacity-90 transition-all"
                style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>
                💾 Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
