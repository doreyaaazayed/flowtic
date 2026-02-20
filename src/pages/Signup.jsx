import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthBackground from '../components/AuthBackground';

/* Password strength calculator */
const getStrength = (pw) => {
  if (!pw) return { pct: 0, label: '', color: '' };
  let s = 0;
  if (pw.length >= 8)             s++;
  if (pw.length >= 12)            s++;
  if (/[A-Z]/.test(pw))          s++;
  if (/[0-9]/.test(pw))          s++;
  if (/[^A-Za-z0-9]/.test(pw))   s++;
  if (s <= 1) return { pct: 20,  label: 'Weak',   color: '#ef4444' };
  if (s <= 2) return { pct: 45,  label: 'Fair',   color: '#f59e0b' };
  if (s <= 3) return { pct: 70,  label: 'Good',   color: '#3b82f6' };
  return       { pct: 100, label: 'Strong', color: '#10b981' };
};

const validate = (form) => {
  const e = {};
  if (!form.firstName.trim()) e.firstName = 'First name is required';
  if (!form.lastName.trim())  e.lastName  = 'Last name is required';
  if (!form.email)            e.email     = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
  if (!form.password)         e.password  = 'Password is required';
  else if (form.password.length < 6)         e.password = 'Must be at least 6 characters';
  if (!form.confirm)          e.confirm   = 'Please confirm your password';
  else if (form.confirm !== form.password)   e.confirm  = 'Passwords do not match';
  if (!form.terms)            e.terms     = 'You must accept the terms';
  return e;
};

/* Reusable field */
function Field({ label, icon, error, half = false, children }) {
  return (
    <div className={half ? '' : ''}>
      <label className="block text-xs font-semibold mb-2" style={{ color: '#6070a0' }}>{label}</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base leading-none select-none" style={{ color: '#6070a0' }}>
          {icon}
        </span>
        {children}
      </div>
      {error && <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#f87171' }}>⚠ {error}</p>}
    </div>
  );
}

export default function Signup() {
  const navigate  = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    password: '', confirm: '', terms: false,
  });
  const [showPass,    setShowPass]    = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const [success,  setSuccess]  = useState(false);

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  const strength  = getStrength(form.password);

  const inputBase =
    'w-full pl-11 pr-4 py-3 rounded-xl text-white text-sm outline-none transition-all duration-300 ' +
    'placeholder-[#3a4060] bg-white/5';

  const borderStyle = (key) => ({
    border: `1px solid ${errors[key] ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)'}`,
  });

  const focusIn  = (e) => { e.target.style.borderColor = 'rgba(255,215,0,0.5)'; e.target.style.background = 'rgba(255,255,255,0.07)'; };
  const focusOut = (key) => (e) => {
    e.target.style.borderColor = errors[key] ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.08)';
    e.target.style.background  = 'rgba(255,255,255,0.05)';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/'), 1400);
    }, 1800);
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
        className="fixed top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium no-underline transition-all duration-200 hover:-translate-x-1"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#a0a8c0' }}
      >
        ← Back to Home
      </Link>

      {/* ── Card ── */}
      <div className="relative z-10 w-full max-w-lg mx-4 my-10 animate-fade-up">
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
            <h1 className="text-2xl font-black text-white mb-2">Create Your Account 🚀</h1>
            <p className="text-sm" style={{ color: '#6070a0' }}>Join thousands of Egyptians discovering amazing events</p>
          </div>

          {/* Success banner */}
          {success && (
            <div
              className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-6 text-sm font-semibold"
              style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', color: '#34d399' }}
            >
              🎉 Account created! Welcome to EventEG!
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

            {/* Name row */}
            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name" icon="👤" error={errors.firstName}>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={e => set('firstName', e.target.value)}
                  placeholder="Ahmed"
                  className={inputBase}
                  style={borderStyle('firstName')}
                  onFocus={focusIn}
                  onBlur={focusOut('firstName')}
                />
              </Field>
              <Field label="Last Name" icon="👤" error={errors.lastName}>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={e => set('lastName', e.target.value)}
                  placeholder="Mohamed"
                  className={inputBase}
                  style={borderStyle('lastName')}
                  onFocus={focusIn}
                  onBlur={focusOut('lastName')}
                />
              </Field>
            </div>

            {/* Email */}
            <Field label="Email Address" icon="📧" error={errors.email}>
              <input
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                placeholder="ahmed@example.com"
                className={inputBase}
                style={borderStyle('email')}
                onFocus={focusIn}
                onBlur={focusOut('email')}
              />
            </Field>

            {/* Phone */}
            <Field label="Phone Number (Optional)" icon="📱">
              <input
                type="tel"
                value={form.phone}
                onChange={e => set('phone', e.target.value)}
                placeholder="+20 100 000 0000"
                className={inputBase}
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                onFocus={focusIn}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
              />
            </Field>

            {/* Password */}
            <Field label="Password" icon="🔒" error={errors.password}>
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={e => set('password', e.target.value)}
                placeholder="Create a strong password"
                className={`${inputBase} pr-12`}
                style={borderStyle('password')}
                onFocus={focusIn}
                onBlur={focusOut('password')}
              />
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-base bg-transparent border-none cursor-pointer hover:scale-110 transition-all"
                style={{ color: '#6070a0' }}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </Field>

            {/* Password strength bar */}
            {form.password && (
              <div className="-mt-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs" style={{ color: '#5a6080' }}>Password strength</span>
                  <span className="text-xs font-semibold" style={{ color: strength.color }}>{strength.label}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${strength.pct}%`, background: strength.color }}
                  />
                </div>
              </div>
            )}

            {/* Confirm password */}
            <Field label="Confirm Password" icon="🔐" error={errors.confirm}>
              <input
                type={showConfirm ? 'text' : 'password'}
                value={form.confirm}
                onChange={e => set('confirm', e.target.value)}
                placeholder="Repeat your password"
                className={`${inputBase} pr-12`}
                style={borderStyle('confirm')}
                onFocus={focusIn}
                onBlur={focusOut('confirm')}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-base bg-transparent border-none cursor-pointer hover:scale-110 transition-all"
                style={{ color: '#6070a0' }}
              >
                {showConfirm ? '🙈' : '👁️'}
              </button>
            </Field>

            {/* Terms */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.terms}
                  onChange={e => set('terms', e.target.checked)}
                  className="w-4 h-4 rounded mt-0.5 cursor-pointer accent-yellow-400 flex-shrink-0"
                />
                <span className="text-xs leading-relaxed" style={{ color: '#8090b0' }}>
                  I agree to the{' '}
                  <a href="#" className="no-underline hover:underline" style={{ color: '#ffd700' }}>Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="no-underline hover:underline" style={{ color: '#ffd700' }}>Privacy Policy</a>
                </span>
              </label>
              {errors.terms && <p className="text-xs mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.terms}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-4 rounded-2xl font-bold text-base border-0 cursor-pointer mt-1
                hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,215,0,0.4)] transition-all duration-300"
              style={{
                background: success
                  ? 'linear-gradient(135deg,#10b981,#34d399)'
                  : 'linear-gradient(135deg,#ffd700,#ff8c00)',
                color: '#0a0e27',
                opacity: loading ? 0.8 : 1,
              }}
            >
              {loading ? '⏳  Creating account…' : success ? '🎉  Welcome aboard!' : '🚀  Create My Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
            <span className="text-xs" style={{ color: '#3a4060' }}>or sign up with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[{ icon: '🌐', label: 'Google' }, { icon: '📘', label: 'Facebook' }].map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5 border-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              >
                <span>{icon}</span> {label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm mt-7" style={{ color: '#5a6080' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-bold no-underline hover:underline" style={{ color: '#ffd700' }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
