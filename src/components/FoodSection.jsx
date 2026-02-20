import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const menu = [
  { emoji: '🍔', name: 'Classic Burger',    price: 85,  cat: 'Food' },
  { emoji: '🍕', name: 'Pepperoni Pizza',   price: 120, cat: 'Food' },
  { emoji: '🌮', name: 'Chicken Wrap',      price: 75,  cat: 'Food' },
  { emoji: '🥤', name: 'Fresh Juice',       price: 45,  cat: 'Drinks' },
  { emoji: '☕', name: 'Hot Cappuccino',    price: 55,  cat: 'Drinks' },
  { emoji: '🍰', name: 'Chocolate Slice',   price: 65,  cat: 'Desserts' },
];

export default function FoodSection() {
  const ref = useRef(null);
  const [cart, setCart] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      e => e.forEach(x => { if (x.isIntersecting) x.target.classList.add('visible'); }),
      { threshold: 0.1 },
    );
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const add = (name) => setCart(c => ({ ...c, [name]: (c[name] || 0) + 1 }));
  const total = Object.entries(cart).reduce((sum, [name, qty]) => {
    const item = menu.find(m => m.name === name);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  return (
    <section id="food" ref={ref} className="py-28 px-6 relative overflow-hidden noise"
      style={{ background: 'linear-gradient(180deg,#0c1017 0%,#07090f 100%)' }}>

      <div className="section-glow" style={{ background: 'linear-gradient(90deg,transparent,rgba(244,63,94,0.2),transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5"
            style={{ background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.15)', color: '#fb7185' }}>
            Food & Beverages
          </span>
          <h2 className="font-extrabold mb-4 tracking-tight" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Order Food Right From <span className="gradient-rose">Your Seat</span>
          </h2>
          <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: '#94a3b8' }}>
            No more missing the action to queue for food. Browse menus, order in seconds,
            and get it delivered to your gate or seat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* LEFT */}
          <div className="reveal flex flex-col gap-3">
            {[
              { icon: '📱', c: '#fb7185', t: 'Order from Your Phone', d: 'Browse the full venue menu and place your order without leaving your seat.' },
              { icon: '⚡', c: '#22d3ee', t: 'Ready in Minutes', d: 'Vendors prepare your order while you enjoy the event. Pick up or get delivered.' },
              { icon: '💳', c: '#34d399', t: 'Pre-Pay Seamlessly', d: 'Pay with your ticket wallet, card, or Vodafone Cash. No cash, no waiting.' },
              { icon: '🤖', c: '#818cf8', t: 'AI Smart Suggestions', d: 'Our AI recommends food based on the event type, weather, and your past orders.' },
            ].map(({ icon, c, t, d }) => (
              <div key={t} className="flex gap-3.5 p-4 rounded-xl transition-all duration-300 cursor-default"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${c}20`; e.currentTarget.style.background = `${c}06`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
                  style={{ background: `${c}0a`, border: `1px solid ${c}15` }}>
                  {icon}
                </div>
                <div>
                  <h4 className="font-medium text-white text-sm mb-0.5">{t}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>{d}</p>
                </div>
              </div>
            ))}
            <Link to="/food"
              className="inline-flex items-center gap-2 mt-3 px-6 py-3 rounded-xl font-semibold text-sm no-underline self-start transition-all duration-300"
              style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', color: '#fff' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 25px rgba(244,63,94,0.3)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              View Full Menu
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>

          {/* RIGHT */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="px-5 py-3.5 flex items-center justify-between"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: 'rgba(244,63,94,0.03)' }}>
                <span className="font-semibold text-white text-sm">Event Menu Preview</span>
                {total > 0 && (
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold"
                    style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', color: '#fff' }}>
                    Cart: {total} EGP
                  </span>
                )}
              </div>
              <div className="p-3 flex flex-col gap-1">
                {menu.map(({ emoji, name, price, cat }) => (
                  <div key={name} className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-150"
                    style={{ background: cart[name] ? 'rgba(244,63,94,0.04)' : 'transparent' }}
                    onMouseEnter={e => { if (!cart[name]) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                    onMouseLeave={e => { if (!cart[name]) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{emoji}</span>
                      <div>
                        <p className="text-sm font-medium text-white">{name}</p>
                        <p className="text-[11px]" style={{ color: '#475569' }}>{cat}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-semibold" style={{ color: '#fb7185' }}>{price} EGP</span>
                      <button
                        onClick={() => add(name)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold border-0 cursor-pointer transition-all duration-200 hover:scale-110"
                        style={{
                          background: cart[name] ? 'linear-gradient(135deg,#f43f5e,#e11d48)' : 'rgba(244,63,94,0.08)',
                          color: cart[name] ? '#fff' : '#fb7185',
                        }}
                      >
                        {cart[name] ? cart[name] : '+'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {total > 0 && (
                <div className="px-5 pb-4">
                  <button className="w-full py-2.5 rounded-xl font-semibold text-sm border-0 cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', color: '#fff' }}>
                    Checkout — {total} EGP
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
