import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(true); }
      reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = init ? Math.random() * 800 : 800;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.speedZ = Math.random() * 1.2 + 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
        // Creative palette: cyan, indigo, rose, white, teal
        const palette = [[6,182,212],[99,102,241],[244,63,94],[255,255,255],[20,184,166]];
        this.color = palette[Math.floor(Math.random() * palette.length)];
      }
      update() {
        this.z -= this.speedZ;
        if (this.z <= 0) { this.reset(); return; }
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        const p = 800 / (800 - this.z) * 0.3 + 0.7;
        const x = (this.x - canvas.width / 2) * p + canvas.width / 2;
        const y = (this.y - canvas.height / 2) * p + canvas.height / 2;
        const sz = Math.max(0.1, this.size * p);
        const op = this.opacity * (1 - this.z / 800);
        const [r, g, b] = this.color;
        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${op})`;
        ctx.fill();
      }
    }

    const particles = Array.from({ length: 100 }, () => new Particle());

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6,182,212,${(1 - d / 100) * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      particles.forEach(p => {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        if (Math.sqrt(dx * dx + dy * dy) < 80) { p.speedX += dx * 0.0005; p.speedY += dy * 0.0005; }
      });
    };
    window.addEventListener('mousemove', onMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawConnections();
      particles.forEach(p => { p.update(); p.draw(); });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
      style={{ background: 'linear-gradient(160deg, #07090f 0%, #0c1017 25%, #0a0e18 60%, #07090f 100%)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Ambient orbs — creative multi-color */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-32 w-125 h-125 rounded-full animate-pulse-soft"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12), transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/4 -right-40 w-100 h-100 rounded-full animate-pulse-soft"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1), transparent 70%)', filter: 'blur(80px)', animationDelay: '2s' }} />
        <div className="absolute -bottom-32 left-1/4 w-125 h-75 rounded-full animate-pulse-soft"
          style={{ background: 'radial-gradient(circle, rgba(244,63,94,0.08), transparent 70%)', filter: 'blur(100px)', animationDelay: '4s' }} />
      </div>

      {/* Floating shapes — multi-color */}
      <div className="absolute inset-0 z-2 pointer-events-none">
        <div className="absolute top-[15%] right-[10%] w-32 h-32 border border-cyan-500/10 rounded-2xl animate-float"
          style={{ transform: 'rotate(15deg)' }} />
        <div className="absolute bottom-[20%] left-[8%] w-24 h-24 border border-rose-500/10 rounded-full animate-float-slow" />
        <div className="absolute top-[45%] left-[5%] w-16 h-16 animate-float opacity-10"
          style={{ background: 'linear-gradient(135deg,#6366f1,#06b6d4)', clipPath: 'polygon(50% 0%,0% 100%,100% 100%)', animationDelay: '1s' }} />
        <div className="absolute top-[60%] right-[15%] w-12 h-12 animate-float-slow opacity-10"
          style={{ background: 'linear-gradient(135deg,#f43f5e,#fb7185)', clipPath: 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)', animationDelay: '3s' }} />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-up">

        {/* Badge */}
        <div className="animate-fade-down inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full text-[11px] font-semibold tracking-widest uppercase"
          style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.18)', color: '#22d3ee' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22d3ee' }} />
          Egypt's Premier Event Platform
        </div>

        {/* Title */}
        <h1 className="font-extrabold leading-[1.1] mb-6 tracking-tight" style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)' }}>
          <span className="block text-white">Discover & Book</span>
          <span className="block gradient-cyan">Amazing Events</span>
          <span className="block text-white/60" style={{ fontSize: '0.75em' }}>Across Egypt</span>
        </h1>

        {/* Description */}
        <p className="max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#94a3b8', fontSize: 'clamp(0.95rem,1.8vw,1.1rem)' }}>
          From concerts to sports, art exhibitions to comedy shows — find the best events
          in Cairo, Alexandria, and beyond. Secure your tickets in seconds.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          <Link to="/events"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm no-underline transition-all duration-300"
            style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)', color: '#fff' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 12px 35px rgba(6,182,212,0.35)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Browse Events
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
          <a href="#about"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-medium text-sm no-underline transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#e2e8f0' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
          >
            Learn More
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-10 sm:gap-16">
          {[
            { n: '500+', l: 'Events Monthly',   c: '#22d3ee' },
            { n: '50K+', l: 'Happy Customers',  c: '#818cf8' },
            { n: '27',   l: 'Egyptian Cities',   c: '#fb7185' },
            { n: '99%',  l: 'Satisfaction',       c: '#34d399' },
          ].map(({ n, l, c }) => (
            <div key={l} className="text-center">
              <div className="text-2xl font-bold" style={{ color: c }}>{n}</div>
              <div className="text-[11px] mt-0.5 tracking-wide" style={{ color: '#64748b' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-40">
        <div className="w-5 h-8 rounded-full flex justify-center pt-1.5" style={{ border: '1px solid rgba(6,182,212,0.25)' }}>
          <div className="w-0.5 h-1.5 rounded-full animate-scroll" style={{ background: '#22d3ee' }} />
        </div>
      </div>
    </section>
  );
}
