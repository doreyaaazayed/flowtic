import { useState } from 'react';
import { Link }     from 'react-router-dom';

const ALL = [
  { id:1,  emoji:'🎵', g:'linear-gradient(135deg,#4f1d96,#7c3aed,#3b82f6)', cat:'Music',    title:'Cairo Jazz Festival 2026',         date:'Mar 15, 2026', loc:'Cairo Opera House',        price:250, hot:true  },
  { id:2,  emoji:'⚽', g:'linear-gradient(135deg,#064e3b,#059669,#10b981)', cat:'Sports',   title:'Al-Ahly vs Zamalek — El Classico', date:'Feb 28, 2026', loc:'Cairo Int. Stadium',       price:350, hot:true  },
  { id:3,  emoji:'🏛️', g:'linear-gradient(135deg,#78350f,#d97706,#f59e0b)', cat:'Culture',  title:'Pharaonic Heritage Exhibition',    date:'Mar–Apr 2026', loc:'Grand Egyptian Museum',    price:150, hot:false },
  { id:4,  emoji:'🎤', g:'linear-gradient(135deg,#831843,#db2777,#f472b6)', cat:'Comedy',   title:'Stand-Up Night — Cairo Edition',  date:'Mar 8, 2026',  loc:'El Sawy Culturewheel',     price:200, hot:false },
  { id:5,  emoji:'🎸', g:'linear-gradient(135deg,#1e3a5f,#2563eb,#60a5fa)', cat:'Music',    title:'Alexandria Rock Fest 2026',        date:'Apr 5, 2026',  loc:'Mediterranean Arena, Alex',price:300, hot:false },
  { id:6,  emoji:'🏊', g:'linear-gradient(135deg,#0c4a6e,#0284c7,#38bdf8)', cat:'Sports',   title:'Egypt Swimming Championship',      date:'Mar 20, 2026', loc:'Cairo Aquatic Center',     price:100, hot:false },
  { id:7,  emoji:'🎨', g:'linear-gradient(135deg,#4c1d95,#7c3aed,#c4b5fd)', cat:'Culture',  title:'Modern Art Biennale Cairo',        date:'Apr 12, 2026', loc:'Zamalek Art Gallery',      price:80,  hot:false },
  { id:8,  emoji:'🎭', g:'linear-gradient(135deg,#7f1d1d,#dc2626,#f87171)', cat:'Theatre',  title:'Macbeth — Cairo Modern Theatre',   date:'Mar 25, 2026', loc:'Cairo Cultural Palace',    price:180, hot:false },
  { id:9,  emoji:'🎪', g:'linear-gradient(135deg,#064e3b,#065f46,#34d399)', cat:'Festival', title:'Sharm El-Sheikh Beach Festival',   date:'May 1, 2026',  loc:'Naama Bay, Sharm El-Sheikh',price:500, hot:true  },
  { id:10, emoji:'🤸', g:'linear-gradient(135deg,#4a044e,#a21caf,#e879f9)', cat:'Sports',   title:'Cairo Gymnastics Open',            date:'Apr 18, 2026', loc:'Sporting Club, Alex',      price:120, hot:false },
  { id:11, emoji:'🎻', g:'linear-gradient(135deg,#1e1b4b,#3730a3,#818cf8)', cat:'Music',    title:'Cairo Symphony Orchestra Night',   date:'Mar 30, 2026', loc:'Cairo Opera House',        price:220, hot:false },
  { id:12, emoji:'🏋️', g:'linear-gradient(135deg,#1c1917,#44403c,#a8a29e)', cat:'Sports',   title:'Egypt Fitness Expo 2026',          date:'Apr 2, 2026',  loc:'CICC, New Cairo',          price:150, hot:false },
];

const CATS = ['All', 'Music', 'Sports', 'Culture', 'Comedy', 'Theatre', 'Festival'];

export default function Events() {
  const [search, setSearch] = useState('');
  const [cat,    setCat]    = useState('All');
  const [sort,   setSort]   = useState('date');

  const list = ALL
    .filter(e => (cat === 'All' || e.cat === cat) && e.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === 'price' ? a.price - b.price : a.id - b.id);

  return (
    <div className="min-h-screen" style={{ background: '#04081a' }}>

      {/* Page header */}
      <div className="pt-24 pb-10 px-6 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#08002e,#0d0040,#04081a)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(124,58,237,0.2),transparent 60%)' }} />
        <Link to="/" className="relative inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm no-underline transition-all hover:-translate-x-1"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}>
          ← Back to Home
        </Link>
        <h1 className="relative font-black text-white mb-3" style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
          Browse <span className="gradient-gold">All Events</span>
        </h1>
        <p className="relative text-[#8090b0] max-w-xl mx-auto">Discover events across Egypt — book your tickets before they sell out!</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24 pt-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6080]">🔍</span>
            <input type="text" placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl text-white text-sm outline-none placeholder-[#3a4060]"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              onFocus={e => { e.target.style.borderColor = 'rgba(255,215,0,0.5)'; }}
              onBlur={e  => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="px-4 py-3 rounded-xl text-white text-sm outline-none cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <option value="date">Sort: By Date</option>
            <option value="price">Sort: Price ↑</option>
          </select>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className="px-4 py-1.5 rounded-full text-sm font-medium border-0 cursor-pointer transition-all duration-200"
              style={{
                background: cat === c ? 'linear-gradient(135deg,#ffd700,#ff8c00)' : 'rgba(255,255,255,0.05)',
                color:      cat === c ? '#0a0e27' : '#a0a8c0',
                border:     cat === c ? 'none' : '1px solid rgba(255,255,255,0.1)',
              }}>
              {c}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#5a6080] mb-6">{list.length} events found</p>

        {/* Event grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {list.map(ev => (
            <Link key={ev.id} to={`/events/${ev.id}`}
              className="no-underline rounded-3xl overflow-hidden flex flex-col transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.borderColor='rgba(255,215,0,0.3)'; e.currentTarget.style.boxShadow='0 20px 50px rgba(0,0,0,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.borderColor='rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow=''; }}
            >
              <div className="h-40 relative flex items-center justify-center text-6xl" style={{ background: ev.g }}>
                {ev.emoji}
                {ev.hot && <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white" style={{ background: 'rgba(239,68,68,0.9)' }}>🔥 HOT</span>}
                <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold" style={{ background: 'rgba(0,0,0,0.5)', color: '#fbbf24' }}>{ev.cat}</span>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-sm text-white leading-snug mb-3">{ev.title}</h3>
                <div className="flex flex-col gap-1.5 mb-3 flex-1 text-xs text-[#6070a0]">
                  <span>📅 {ev.date}</span>
                  <span>📍 {ev.loc}</span>
                </div>
                <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px dashed rgba(255,255,255,0.08)' }}>
                  <span className="font-black gradient-gold">{ev.price} <span className="text-xs font-normal text-[#6070a0]">EGP</span></span>
                  <span className="px-3 py-1.5 rounded-xl text-xs font-bold text-[#0a0e27]" style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)' }}>Book →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {list.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">😔</p>
            <p className="text-[#8090b0]">No events found. Try a different search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
