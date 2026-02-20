import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthBackground from '../components/AuthBackground';

const validate = (form) => {
  const errs = {};
  if (!form.email)                          errs.email    = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email  = 'Enter a valid email address';
  if (!form.password)                       errs.password = 'Password is required';
  else if (form.password.length < 6)        errs.password = 'Password must be at least 6 characters';
  return errs;
};

/* Reusable styled input */
function Field({ label, icon, error, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold mb-2" style={{ color: '#6070a0' }}>{label}</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base leading-none select-none" style={{ color: '#6070a0' }}>
          {icon}
        </span>
        {children}
      </div>
      {error && (
        <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#f87171' }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [form,     setForm]     = useState({ email: '', password: '', remember: false });
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const [success,  setSuccess]  = useState(false);

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  const inputBase =
    'w-full pl-11 pr-4 py-3.5 rounded-xl text-white text-sm outline-none transition-all duration-300 ' +
    'placeholder-[#3a4060] bg-white/5';

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/'), 1200);
    }, 1600);
  };

  return (
    <div
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#08002e 0%,#0d0040 25%,#0a0e27 60%,#04081a 100%)' }}
    >
      <AuthBackground />

      {/* Back to home */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium no-underline transition-all duration-200
          hover:-translate-x-1"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}
      >
        ← Back to Home
      </Link>

      {/* ── Card ── */}
      <div className="relative z-10 w-full max-w-md mx-4 my-10 animate-fade-up">
        <div
          className="rounded-3xl p-8 sm:p-10"
          style={{
            background: 'rgba(8,12,35,0.85)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,215,0,0.05)',
          }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-3 no-underline mb-5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                style={{ background: 'linear-gradient(135deg,#ffd700,#ff8c00)', boxShadow: '0 4px 20px rgba(255,215,0,0.4)' }}
              >
                🎟️
              </div>
              <span className="text-2xl font-black gradient-white-gold">
                Event<span style={{ color: '#ffd700', WebkitTextFillColor: '#ffd700' }}>EG</span>
              </span>
            </Link>
            <h1 className="text-2xl font-black text-white mb-2">Welcome Back! 👋</h1>
            <p className="text-sm" style={{ color: '#6070a0' }}>Sign in to access your account and tickets</p>
          </div>

          {/* Success banner */}
          {success && (
            <div
              className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-6 text-sm font-semibold"
              style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', color: '#34d399' }}
            >
              ✅ Login successful! Redirecting…
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

            {/* Email */}
            <Field label="Email Address" icon="📧" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                placeholder="ahmed@example.com"
                className={inputBase}
                style={{ border: `1px solid ${errors.email ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)'}` }}
                onFocus={e  => { e.target.style.borderColor = 'rgba(255,215,0,0.5)'; e.target.style.background = 'rgba(255,255,255,0.07)'; }}
                onBlur={e   => { e.target.style.borderColor = errors.email ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
              />
            </Field>

            {/* Password */}
            <Field label="Password" icon="🔒" error={errors.password}>
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => set('password', e.target.value)}
                placeholder="Enter your password"
                className={`${inputBase} pr-12`}
                style={{ border: `1px solid ${errors.password ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)'}` }}
                onFocus={e => { e.target.style.borderColor = 'rgba(255,215,0,0.5)'; e.target.style.background = 'rgba(255,255,255,0.07)'; }}
                onBlur={e  => { e.target.style.borderColor = errors.password ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
              />
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-base bg-transparent border-none cursor-pointer transition-all duration-200 hover:scale-110"
                style={{ color: '#6070a0' }}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </Field>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={e => set('remember', e.target.checked)}
                  className="w-4 h-4 rounded cursor-pointer accent-yellow-400"
                />
                <span className="text-xs" style={{ color: '#8090b0' }}>Remember me</span>
              </label>
              <a href="#" className="text-xs font-semibold no-underline hover:underline" style={{ color: '#ffd700' }}>
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-4 rounded-2xl font-bold text-base border-0 cursor-pointer
                hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,215,0,0.4)] transition-all duration-300"
              style={{
                background: success
                  ? 'linear-gradient(135deg,#10b981,#34d399)'
                  : 'linear-gradient(135deg,#ffd700,#ff8c00)',
                color: '#0a0e27',
                opacity: loading ? 0.8 : 1,
              }}
            >
              {loading ? '⏳  Signing in…' : success ? '✅  Redirecting…' : '🔑  Login to EventEG'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <span className="text-xs" style={{ color: '#3a4060' }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Social logins */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: '🌐', label: 'Google' },
              { icon: '📘', label: 'Facebook' },
            ].map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white cursor-pointer
                  transition-all duration-200 hover:-translate-y-0.5 border-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              >
                <span>{icon}</span> {label}
              </button>
            ))}
          </div>

          {/* Sign up link */}
          <p className="text-center text-sm mt-7" style={{ color: '#5a6080' }}>
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold no-underline hover:underline" style={{ color: '#ffd700' }}>
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
