import { useState } from 'react';
import { Link }     from 'react-router-dom';

const EVENTS_DATA = [
  { id:1, title:'Cairo Jazz Festival 2026',       sold:1840, cap:2500, revenue:460000, status:'On Sale',  date:'Mar 15' },
  { id:2, title:'Al-Ahly vs Zamalek — El Classico',sold:480, cap:500,  revenue:168000, status:'Almost Full',date:'Feb 28'},
  { id:3, title:'Pharaonic Heritage Exhibition',  sold:3210, cap:9999, revenue:481500, status:'On Sale',  date:'Mar–Apr' },
  { id:4, title:'Sharm El-Sheikh Beach Festival', sold:1200, cap:5000, revenue:600000, status:'On Sale',  date:'May 1' },
];

const TABS = [
  { key:'overview',  icon:'📊', label:'Overview'      },
  { key:'events',    icon:'🎟️', label:'Events'        },
  { key:'users',     icon:'👥', label:'Users'         },
  { key:'ai',        icon:'🤖', label:'AI Analytics'  },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  const totalRevenue = EVENTS_DATA.reduce((s, e) => s + e.revenue, 0);
  const totalSold    = EVENTS_DATA.reduce((s, e) => s + e.sold, 0);

  return (
    <div className="min-h-screen" style={{ background: '#04081a' }}>

      {/* Header */}
      <div className="pt-24 pb-8 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#1a0a00,#3d1a00,#04081a)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(255,215,0,0.1),transparent 60%)' }} />
        <div className="relative max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs text-[#ffd700] uppercase tracking-widest mb-1 font-semibold">Admin Panel</p>
            <h1 className="font-black text-white text-2xl">EventEG Dashboard</h1>
          </div>
          <Link to="/" className="px-4 py-2 rounded-full text-sm no-underline hover:-translate-x-1 transition-all"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}>
            ← Home
          </Link>
        </div>

        {/* KPI cards */}
        <div className="relative max-w-6xl mx-auto mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon:'💰', n:`${(totalRevenue/1000).toFixed(0)}K EGP`, l:'Total Revenue',    c:'#ffd700', delta:'+12.5%' },
            { icon:'🎟️', n:totalSold.toLocaleString(),              l:'Tickets Sold',     c:'#8b5cf6', delta:'+8.3%'  },
            { icon:'🎪', n:'4',                                      l:'Active Events',    c:'#3b82f6', delta:'Live'   },
            { icon:'👥', n:'50,842',                                 l:'Registered Users', c:'#10b981', delta:'+340 today' },
          ].map(({ icon, n, l, c, delta }) => (
            <div key={l} className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${c}25` }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{icon}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold" style={{ background: `${c}18`, color: c }}>{delta}</span>
              </div>
              <div className="text-xl font-black text-white mb-0.5">{n}</div>
              <div className="text-xs text-[#5a6080]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24 pt-8">
        {/* Tab nav */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl w-fit" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {TABS.map(({ key, icon, label }) => (
            <button key={key} onClick={() => setTab(key)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border-0 cursor-pointer transition-all duration-200"
              style={{ background: tab === key ? 'linear-gradient(135deg,#ffd700,#ff8c00)' : 'transparent', color: tab === key ? '#0a0e27' : '#8090b0' }}>
              {icon} {label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="flex flex-col gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Revenue chart placeholder */}
              <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h3 className="font-bold text-white mb-4">Revenue This Month</h3>
                <div className="flex items-end gap-2 h-32">
                  {[40,65,55,80,70,90,75,95,85,100,88,95].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-default"
                      style={{ height: `${h}%`, background: `linear-gradient(to top,#ffd700,#ff8c00)`, opacity: 0.7 + i * 0.02 }} />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-[#3a4060] mt-2">
                  <span>Feb 1</span><span>Feb 16</span><span>Feb 28</span>
                </div>
              </div>

              {/* Ticket categories */}
              <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h3 className="font-bold text-white mb-4">Sales by Category</h3>
                {[
                  { cat:'Music',   pct:38, c:'#8b5cf6' },
                  { cat:'Sports',  pct:28, c:'#10b981' },
                  { cat:'Culture', pct:18, c:'#f59e0b' },
                  { cat:'Other',   pct:16, c:'#3b82f6' },
                ].map(({ cat, pct, c }) => (
                  <div key={cat} className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#8090b0]">{cat}</span>
                      <span className="font-semibold" style={{ color: c }}>{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: c }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <h3 className="font-bold text-white mb-4">Recent Activity</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon:'🎟️', msg:'Ahmed M. purchased 2x Cairo Jazz tickets',       time:'2 min ago', c:'#ffd700' },
                  { icon:'🔄', msg:'Sara K. resold Al-Ahly ticket on White Market',    time:'5 min ago', c:'#10b981' },
                  { icon:'🤖', msg:'Face ID enrolled for 142 new attendees',           time:'12 min ago',c:'#8b5cf6' },
                  { icon:'🍕', msg:'Food order placed — 3 items, Zamalek zone B',      time:'18 min ago',c:'#f59e0b' },
                  { icon:'👤', msg:'New creator account: "Pyramids Sound Festival"',   time:'25 min ago',c:'#3b82f6' },
                ].map(({ icon, msg, time, c }) => (
                  <div key={msg} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                      style={{ background: `${c}18`, border: `1px solid ${c}30` }}>{icon}</div>
                    <p className="flex-1 text-sm text-[#8090b0]">{msg}</p>
                    <span className="text-xs text-[#3a4060] flex-shrink-0">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EVENTS tab */}
        {tab === 'events' && (
          <div className="flex flex-col gap-4">
            {EVENTS_DATA.map(({ id, title, sold, cap, revenue, status, date }) => (
              <div key={id} className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-white text-sm">{title}</h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ background: status === 'Almost Full' ? 'rgba(239,68,68,0.12)' : 'rgba(16,185,129,0.12)', color: status === 'Almost Full' ? '#f87171' : '#34d399' }}>
                        {status}
                      </span>
                    </div>
                    <div className="text-xs text-[#6070a0] mb-3">📅 {date} · {sold}/{cap} tickets sold</div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <div className="h-full rounded-full" style={{ width: `${(sold/cap*100).toFixed(0)}%`, background: sold/cap > 0.9 ? 'linear-gradient(90deg,#ef4444,#f87171)' : 'linear-gradient(90deg,#ffd700,#ff8c00)' }} />
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-black gradient-gold text-lg">{(revenue/1000).toFixed(0)}K EGP</div>
                    <div className="text-xs text-[#5a6080]">Revenue</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* USERS tab */}
        {tab === 'users' && (
          <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-white">User Management</h3>
              <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(59,130,246,0.12)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)' }}>50,842 Total Users</span>
            </div>
            {[
              { name:'Ahmed Mohamed', email:'ahmed@example.com',   tickets:3,  role:'User',    joined:'Jan 2024' },
              { name:'Sara Khalil',   email:'sara@example.com',    tickets:12, role:'Creator', joined:'Mar 2023' },
              { name:'Omar Farouk',   email:'omar@example.com',    tickets:7,  role:'User',    joined:'Jun 2024' },
              { name:'Nour Tarek',    email:'nour@example.com',    tickets:25, role:'Creator', joined:'Oct 2022' },
            ].map(({ name, email, tickets, role, joined }) => (
              <div key={email} className="flex items-center justify-between py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
                    style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)', color: '#0a0e27' }}>
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{name}</p>
                    <p className="text-xs text-[#5a6080]">{email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-[#6070a0]">{tickets} tickets</span>
                  <span className="px-2.5 py-1 rounded-full font-semibold"
                    style={{ background: role === 'Creator' ? 'rgba(139,92,246,0.12)' : 'rgba(255,255,255,0.06)', color: role === 'Creator' ? '#a78bfa' : '#8090b0' }}>
                    {role}
                  </span>
                  <span className="text-[#3a4060] hidden sm:block">{joined}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI ANALYTICS tab */}
        {tab === 'ai' && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title:'🧬 Face ID Stats',     color:'#8b5cf6', stats:[['Enrolled Users','12,480'],['Avg Scan Time','0.31s'],['Success Rate','99.8%'],['Fraud Blocked','247']] },
              { title:'🚪 Crowd Flow AI',      color:'#3b82f6', stats:[['Entrances Optimised','6'],['Wait Reduction','68%'],['Peak Handled','4,200/hr'],['Incidents','0']] },
              { title:'✨ Recommendation AI', color:'#ffd700', stats:[['CTR from Suggestions','24%'],['Revenue Attributed','180K EGP'],['Precision Score','87%'],['Active Models','3']] },
              { title:'🔄 Fraud Detection',    color:'#10b981', stats:[['Scans Today','9,841'],['Suspicious Flagged','23'],['Fraud Prevented','15'],['Accuracy','99.2%']] },
            ].map(({ title, color, stats }) => (
              <div key={title} className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${color}25` }}>
                <h3 className="font-bold text-white mb-4">{title}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {stats.map(([l, v]) => (
                    <div key={l} className="rounded-xl p-3" style={{ background: `${color}0d` }}>
                      <div className="font-black text-lg mb-0.5" style={{ color }}>{v}</div>
                      <div className="text-[11px] text-[#5a6080]">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
