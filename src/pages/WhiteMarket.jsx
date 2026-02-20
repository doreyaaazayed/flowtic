import { useState } from 'react';
import { Link }     from 'react-router-dom';

const BUY_LISTINGS = [
  { id:1, event:'Cairo Jazz Festival 2026',         tier:'General',  original:250, price:220, seller:'Ahmed M.',  rating:4.9, sales:42, badge:'Below Market', time:'2h ago'  },
  { id:2, event:'Al-Ahly vs Zamalek — El Classico', tier:'East Stand',original:350, price:395, seller:'Sara K.',   rating:5.0, sales:18, badge:'Hot',         time:'1h ago'  },
  { id:3, event:'Sharm El-Sheikh Beach Festival',   tier:'Day Pass', original:500, price:480, seller:'Omar F.',   rating:4.7, sales:63, badge:'Last 1',       time:'30m ago' },
  { id:4, event:'Cairo Symphony Orchestra Night',   tier:'Standard', original:220, price:200, seller:'Nour T.',   rating:4.8, sales:29, badge:'Deal',         time:'3h ago'  },
  { id:5, event:'Alexandria Rock Fest 2026',         tier:'VIP',      original:600, price:550, seller:'Kareem H.', rating:4.6, sales:11, badge:'Negotiable',  time:'5h ago'  },
];

const badgeColor = { 'Below Market':'#10b981', 'Deal':'#10b981', 'Hot':'#ef4444', 'Last 1':'#f59e0b', 'Negotiable':'#3b82f6' };

export default function WhiteMarket() {
  const [tab, setTab] = useState('buy');
  const [filter, setFilter] = useState('');
  const [sold, setSold] = useState(false);

  const listings = BUY_LISTINGS.filter(l => l.event.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="min-h-screen" style={{ background: '#04081a' }}>

      {/* Header */}
      <div className="pt-24 pb-12 px-6 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#021a0e,#064e3b,#04081a)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(16,185,129,0.2),transparent 60%)' }} />
        <Link to="/" className="relative inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm no-underline hover:-translate-x-1 transition-all"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}>
          ← Back to Home
        </Link>
        <h1 className="relative font-black text-white mb-3" style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
          🔄 &nbsp;<span style={{ background: 'linear-gradient(135deg,#10b981,#34d399)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>White Market</span>
        </h1>
        <p className="relative text-[#8090b0] max-w-xl mx-auto">Verified ticket resale — safe, fair, and 100% fraud-protected.</p>

        {/* Trust badges */}
        <div className="relative flex flex-wrap justify-center gap-3 mt-6">
          {['🔒 ID Verified Sellers','🤖 AI Fraud Detection','💳 Secure Escrow','↩️ Buyer Protection'].map(b => (
            <span key={b} className="px-4 py-1.5 rounded-full text-xs font-medium"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#34d399' }}>
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-24 pt-8">

        {/* Tabs */}
        <div className="flex gap-2 mb-8 p-1.5 rounded-2xl w-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {['buy','sell'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="px-6 py-2.5 rounded-xl text-sm font-bold capitalize border-0 cursor-pointer transition-all duration-200"
              style={{
                background: tab === t ? 'linear-gradient(135deg,#10b981,#34d399)' : 'transparent',
                color:      tab === t ? '#0a0e27' : '#8090b0',
              }}>
              {t === 'buy' ? '🛒 Buy Tickets' : '💰 Sell My Ticket'}
            </button>
          ))}
        </div>

        {tab === 'buy' && (
          <>
            <div className="relative mb-8">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6080]">🔍</span>
              <input type="text" placeholder="Search events..." value={filter} onChange={e => setFilter(e.target.value)}
                className="w-full max-w-md pl-11 pr-4 py-3 rounded-xl text-white text-sm outline-none placeholder-[#3a4060]"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(16,185,129,0.5)'; }}
                onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              />
            </div>

            <div className="flex flex-col gap-4">
              {listings.map(({ id, event, tier, original, price, seller, rating, sales, badge, time }) => {
                const below = price < original;
                const bc    = badgeColor[badge] || '#8090b0';
                return (
                  <div key={id} className="rounded-2xl p-5 transition-all duration-200 cursor-pointer"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(16,185,129,0.3)'; e.currentTarget.style.background='rgba(16,185,129,0.04)'; e.currentTarget.style.transform='translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.transform=''; }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-white text-sm">{event}</h3>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: `${bc}18`, color: bc }}>{badge}</span>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-[#6070a0] mb-2">
                          <span>🎟️ {tier}</span>
                          <span>👤 {seller}</span>
                          <span>⭐ {rating} ({sales} sales)</span>
                          <span>🕐 {time}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[#5a6080] line-through">{original} EGP</span>
                          <span className="font-black text-xl" style={{ color: below ? '#34d399' : '#ffd700' }}>{price} EGP</span>
                          {below && <span className="text-xs font-semibold" style={{ color: '#34d399' }}>↓ {original - price} EGP cheaper</span>}
                        </div>
                      </div>
                      <button className="px-6 py-2.5 rounded-xl font-bold text-[#0a0e27] text-sm border-0 cursor-pointer hover:scale-105 hover:shadow-[0_5px_20px_rgba(255,215,0,0.4)] transition-all duration-200"
                        style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)', flexShrink: 0 }}>
                        Buy Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === 'sell' && (
          <div className="max-w-xl">
            {sold ? (
              <div className="rounded-2xl p-8 text-center" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-black text-white text-xl mb-2">Listing Created!</h3>
                <p className="text-sm text-[#34d399]">Your ticket is now live on the White Market.</p>
                <p className="text-xs text-[#5a6080] mt-2">You'll receive payment within 24h of sale.</p>
              </div>
            ) : (
              <div className="rounded-3xl p-8" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h2 className="font-bold text-white text-xl mb-2">Sell Your Ticket</h2>
                <p className="text-sm text-[#6070a0] mb-6">List in seconds. Get paid instantly when it sells.</p>

                <div className="flex flex-col gap-4">
                  {[
                    { l: 'Event Name',        ph: 'e.g. Cairo Jazz Festival 2026' },
                    { l: 'Ticket Tier',        ph: 'e.g. General, VIP...' },
                    { l: 'Your Asking Price (EGP)', ph: 'e.g. 230' },
                    { l: 'Ticket Reference #', ph: 'Found on your e-ticket email' },
                  ].map(({ l, ph }) => (
                    <div key={l}>
                      <label className="block text-xs font-semibold mb-2" style={{ color: '#6070a0' }}>{l}</label>
                      <input type="text" placeholder={ph}
                        className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none placeholder-[#3a4060]"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                        onFocus={e => { e.target.style.borderColor = 'rgba(16,185,129,0.5)'; }}
                        onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                      />
                    </div>
                  ))}

                  <div className="rounded-xl p-4 text-sm" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
                    <p className="font-semibold text-white mb-1">🔒 Seller Protection</p>
                    <p className="text-xs text-[#6070a0]">Your ticket is verified by AI before listing. You receive full payment via instant bank transfer within 24 hours of sale.</p>
                  </div>

                  <button onClick={() => setSold(true)}
                    className="w-full py-4 rounded-2xl font-bold text-[#0a0e27] border-0 cursor-pointer hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(16,185,129,0.4)] transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg,#10b981,#34d399)' }}>
                    🔄 &nbsp;List My Ticket
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
