import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const EVENTS = {
  1:  { emoji:'🎵', g:'linear-gradient(135deg,#4f1d96,#7c3aed,#3b82f6)', title:'Cairo Jazz Festival 2026',         date:'March 15, 2026', time:'7:00 PM', loc:'Cairo Opera House, Zamalek', cat:'Music & Concert', desc:'Experience the finest jazz artists from Egypt and around the world. An unforgettable night of improvisation, soul, and rhythm under Cairo\'s skyline.', tiers:[{n:'General',p:250,avail:1200},{n:'VIP',p:550,avail:200},{n:'Premium',p:950,avail:50}] },
  2:  { emoji:'⚽', g:'linear-gradient(135deg,#064e3b,#059669,#10b981)', title:'Al-Ahly vs Zamalek — El Classico', date:'Feb 28, 2026',   time:'8:30 PM', loc:'Cairo International Stadium',  cat:'Sports',          desc:'The biggest derby in African football. El Classico returns — 75,000 fans, 90 minutes of pure adrenaline. Don\'t miss a single second.', tiers:[{n:'East Stand',p:350,avail:400},{n:'West VIP',p:700,avail:80},{n:'Skybox',p:1500,avail:10}] },
  3:  { emoji:'🏛️', g:'linear-gradient(135deg,#78350f,#d97706,#f59e0b)', title:'Pharaonic Heritage Exhibition',    date:'Mar 1 – Apr 30', time:'9 AM – 8 PM', loc:'Grand Egyptian Museum, Giza', cat:'Art & Culture',   desc:'Walk through 5,000 years of Egyptian civilisation. Over 4,000 artefacts including Tutankhamun\'s golden throne — now on display for the first time.', tiers:[{n:'Adult',p:150,avail:9999},{n:'Student',p:75,avail:9999},{n:'Family (4)',p:400,avail:9999}] },
  4:  { emoji:'🎤', g:'linear-gradient(135deg,#831843,#db2777,#f472b6)', title:'Stand-Up Night — Cairo Edition',  date:'March 8, 2026',  time:'9:00 PM', loc:'El Sawy Culturewheel, Zamalek', cat:'Comedy',          desc:'Cairo\'s funniest night is back. Six top Egyptian comedians, two hours of non-stop laughter. Warning: may cause uncontrollable giggling.', tiers:[{n:'Standard',p:200,avail:40},{n:'Front Row',p:350,avail:10}] },
  9:  { emoji:'🎪', g:'linear-gradient(135deg,#064e3b,#065f46,#34d399)', title:'Sharm El-Sheikh Beach Festival',   date:'May 1–3, 2026',  time:'All Day',  loc:'Naama Bay, Sharm El-Sheikh',  cat:'Festival',        desc:'Three days of music, food, and sun on the Red Sea. 30+ artists, beach parties, and the best street food in Egypt — all in paradise.', tiers:[{n:'Day Pass',p:500,avail:2000},{n:'Weekend',p:1200,avail:500},{n:'VIP All-in',p:2500,avail:50}] },
};

export default function EventDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const ev         = EVENTS[id] || EVENTS[1];
  const [tier,  setTier]  = useState(0);
  const [qty,   setQty]   = useState(1);
  const [booked, setBooked] = useState(false);

  const selected = ev.tiers[tier];
  const total    = selected.price * qty;

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  return (
    <div className="min-h-screen" style={{ background: '#04081a' }}>

      {/* Hero banner */}
      <div className="relative h-72 md:h-96 flex items-end overflow-hidden" style={{ background: ev.g }}>
        <div className="absolute inset-0 text-[180px] flex items-center justify-center opacity-25 select-none pointer-events-none">{ev.emoji}</div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(4,8,26,0.95) 0%,transparent 60%)' }} />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pb-8">
          <Link to="/events" className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full text-xs no-underline"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', color: 'white' }}>
            ← All Events
          </Link>
          <span className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#fbbf24' }}>{ev.cat}</span>
          <h1 className="font-black text-white mb-2" style={{ fontSize: 'clamp(1.5rem,4vw,3rem)' }}>{ev.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <span>📅 {ev.date} · {ev.time}</span>
            <span>📍 {ev.loc}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* LEFT: info */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <h2 className="font-bold text-white text-lg mb-3">About This Event</h2>
            <p className="text-sm text-[#8090b0] leading-relaxed">{ev.desc}</p>
          </div>

          {/* AI Features highlight */}
          <div className="rounded-2xl p-6" style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.2)' }}>
            <h2 className="font-bold text-white text-lg mb-4">🤖 AI-Enhanced Experience</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon:'🧬', t:'Face ID Entry',     d:'Register once, skip every queue' },
                { icon:'🚪', t:'Smart Entrances',   d:'AI guides you to the fastest gate' },
                { icon:'🍕', t:'Order Food',         d:'Delivered to your section' },
              ].map(({ icon, t, d }) => (
                <div key={t} className="rounded-xl p-4 text-center" style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="font-semibold text-white text-xs mb-1">{t}</div>
                  <div className="text-[11px] text-[#6070a0]">{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Venue map placeholder */}
          <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <h2 className="font-bold text-white text-lg">🗺️ Interactive Venue Map</h2>
            </div>
            <div className="h-52 flex items-center justify-center flex-col gap-3 text-[#5a6080]"
              style={{ background: 'linear-gradient(135deg,rgba(59,130,246,0.05),rgba(124,58,237,0.05))' }}>
              <span className="text-4xl">🏟️</span>
              <p className="text-sm">Interactive map loads with your ticket</p>
              <p className="text-xs">AI-assigned entrance will be shown on your e-ticket</p>
            </div>
          </div>
        </div>

        {/* RIGHT: booking */}
        <div className="flex flex-col gap-5">
          {booked ? (
            <div className="rounded-2xl p-6 text-center" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
              <div className="text-5xl mb-3">🎟️</div>
              <h3 className="font-black text-white text-xl mb-2">Booking Confirmed!</h3>
              <p className="text-sm text-[#34d399] mb-1">Your e-ticket has been sent.</p>
              <p className="text-xs text-[#5a6080]">Redirecting to dashboard…</p>
            </div>
          ) : (
            <div className="rounded-2xl p-6 sticky top-24" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h2 className="font-bold text-white text-lg mb-5">Select Tickets</h2>

              {/* Tier selector */}
              <div className="flex flex-col gap-3 mb-6">
                {ev.tiers.map(({ n, p, avail }, i) => (
                  <button key={n} onClick={() => setTier(i)}
                    className="flex items-center justify-between p-4 rounded-xl border-0 cursor-pointer transition-all duration-200 text-left w-full"
                    style={{
                      background: tier === i ? 'rgba(255,215,0,0.1)' : 'rgba(255,255,255,0.03)',
                      border: tier === i ? '2px solid rgba(255,215,0,0.5)' : '2px solid rgba(255,255,255,0.07)',
                    }}>
                    <div>
                      <div className="font-bold text-white text-sm">{n}</div>
                      <div className="text-xs text-[#5a6080]">{avail} remaining</div>
                    </div>
                    <div className="font-black text-lg gradient-gold">{p} EGP</div>
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-[#8090b0]">Quantity</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQty(q => Math.max(1, q-1))}
                    className="w-8 h-8 rounded-lg font-bold text-white border-0 cursor-pointer flex items-center justify-center hover:bg-white/15 transition-colors"
                    style={{ background: 'rgba(255,255,255,0.08)' }}>−</button>
                  <span className="font-bold text-white w-6 text-center">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(10, q+1))}
                    className="w-8 h-8 rounded-lg font-bold text-white border-0 cursor-pointer flex items-center justify-center hover:bg-white/15 transition-colors"
                    style={{ background: 'rgba(255,255,255,0.08)' }}>+</button>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 mb-5" style={{ borderTop: '1px dashed rgba(255,255,255,0.1)', borderBottom: '1px dashed rgba(255,255,255,0.1)' }}>
                <span className="text-sm text-[#8090b0]">Total</span>
                <span className="text-2xl font-black gradient-gold">{total} EGP</span>
              </div>

              <button onClick={handleBook}
                className="w-full py-4 rounded-2xl font-bold text-[#0a0e27] text-base border-0 cursor-pointer
                  hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,215,0,0.4)] transition-all duration-300"
                style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>
                🎟️ &nbsp;Book Now
              </button>

              <p className="text-center text-xs text-[#3a4060] mt-4">
                🔒 Secure checkout · Instant e-ticket delivery
              </p>
            </div>
          )}

          {/* Add food */}
          <Link to="/food"
            className="flex items-center gap-3 p-4 rounded-2xl no-underline transition-all duration-200 hover:-translate-y-1"
            style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
            <span className="text-2xl">🍕</span>
            <div>
              <p className="font-semibold text-white text-sm">Pre-order Food & Drinks</p>
              <p className="text-xs text-[#8090b0]">Ready when you arrive</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
