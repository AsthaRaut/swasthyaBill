import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartPulse, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import skeleton from '../assets/skeleton.jpg';
import { useAuth } from '../context/AuthContext.jsx';

const inputClass =
  'w-full rounded-2xl bg-white border border-brand/15 px-4 py-3.5 text-[15px] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15';

export default function AuthPage() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const switchMode = (next) => {
    setMode(next);
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const digits = mobile.replace(/\D/g, '').slice(-10);

    if (mode === 'signup' && name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[6-9]\d{9}$/.test(digits)) return setError('Enter a valid 10 digit mobile number.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');

    setBusy(true);
    try {
      if (mode === 'login') await login(digits, password);
      else await register(name.trim(), digits, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* LEFT: glowing X-ray with a gentle scanning light */}
      <div
        className="relative overflow-hidden min-h-[380px] md:min-h-screen"
        style={{ background: 'linear-gradient(160deg,#3B3590 0%,#4F46B8 50%,#6A5FD3 100%)' }}
      >
        <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 40%, rgba(255,184,140,0.28), rgba(255,184,140,0) 70%)' }} />
        <div className="absolute inset-0 flex items-center justify-center px-10 pt-6 pb-40 md:pb-44">
          {/* mix-blend-screen makes the image's black background disappear into the indigo panel */}
          <div className="h-full max-h-[620px] w-full max-w-[360px] relative overflow-hidden flex justify-center">
            <img
              src={skeleton}
              alt="X-ray view of the human skeleton"
              className="h-full w-auto max-w-full object-contain mix-blend-screen breathe"
            />
            <div className="scanline scanline-light" />
          </div>
        </div>
        <div className="absolute left-0 right-0 bottom-0 px-8 md:px-12 pb-10 pt-24" style={{ background: 'linear-gradient(to top, rgba(31,35,71,0.6), rgba(31,35,71,0))' }}>
          <div className="flex items-center gap-2 text-white/95 mb-3 font-semibold">
            <HeartPulse size={22} /> SwasthyaBill
          </div>
          <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight max-w-md" style={{ textWrap: 'balance' }}>
            Understand Your Hospital Bill Before You Pay.
          </h2>
        </div>
        <div className="hidden md:block absolute top-0 right-0 bottom-0 w-32" style={{ background: 'linear-gradient(to right, rgba(246,245,251,0), #F6F5FB)' }} />
      </div>

      {/* RIGHT: login / create account */}
      <div className="flex items-center justify-center px-6 sm:px-10 py-12 bg-canvas">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-[400px]">
          <div className="flex items-center gap-2 font-bold text-lg mb-8">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand text-white">
              <HeartPulse size={20} />
            </span>
            SwasthyaBill
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
          <p className="mt-2 text-[15px] text-muted">
            {mode === 'login' ? 'Log in to check your next hospital bill.' : 'It takes less than a minute. Your bill file is never saved.'}
          </p>

          <div className="mt-7 inline-flex p-1 rounded-full bg-white shadow-[0_4px_20px_-8px_rgba(31,35,71,0.25)]" role="tablist">
            {[
              ['login', 'Login'],
              ['signup', 'Create Account'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                onClick={() => switchMode(key)}
                className={'px-5 py-2 rounded-full text-sm font-semibold transition-colors ' + (mode === key ? 'bg-brand text-white shadow' : 'text-muted hover:text-ink')}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="f-name" className="block text-sm font-semibold mb-1.5">Full name</label>
                <input id="f-name" className={inputClass} placeholder="e.g. Sunita Sharma" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </div>
            )}
            <div>
              <label htmlFor="f-mobile" className="block text-sm font-semibold mb-1.5">Mobile number</label>
              <div className="flex gap-2">
                <span className="grid place-items-center px-4 rounded-2xl bg-white border border-brand/15 text-[15px] font-semibold">+91</span>
                <input id="f-mobile" className={inputClass} placeholder="98765 43210" inputMode="numeric" value={mobile} onChange={(e) => setMobile(e.target.value)} autoComplete="tel-national" />
              </div>
            </div>
            <div>
              <label htmlFor="f-password" className="block text-sm font-semibold mb-1.5">Password</label>
              <input id="f-password" type="password" className={inputClass} placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-over-soft text-over-dark text-sm font-semibold px-4 py-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-brand hover:bg-brand-dark disabled:opacity-70 text-white font-bold py-4 text-base shadow-[0_12px_28px_-10px_rgba(79,70,184,0.8)] transition active:scale-[0.99]"
            >
              {busy ? <Loader2 size={18} className="animate-spin" /> : null}
              Continue to Bill Checker
              {!busy && <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />}
            </button>
          </form>

          <p className="mt-5 flex items-center gap-1.5 text-sm text-muted">
            <ShieldCheck size={16} /> Private &amp; secure. Passwords are stored encrypted.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
