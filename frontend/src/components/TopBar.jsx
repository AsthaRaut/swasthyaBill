import { NavLink, Link } from 'react-router-dom';
import { HeartPulse, Globe, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLang } from '../context/LangContext.jsx';

const navClass = ({ isActive }) =>
  'px-3 py-1.5 rounded-full text-sm font-semibold transition ' +
  (isActive ? 'bg-brand-soft text-brand-dark' : 'text-muted hover:text-ink');

export default function TopBar() {
  const { logout } = useAuth();
  const { lang, setLang, t } = useLang();

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-5">
      <Link to="/" className="flex items-center gap-2.5 font-extrabold text-xl">
        <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand text-white">
          <HeartPulse size={20} />
        </span>
        SwasthyaBill
      </Link>

      <nav className="flex items-center gap-1">
        <NavLink to="/" end className={navClass}>{t.navCheck}</NavLink>
        <NavLink to="/bills" className={navClass}>{t.navBills}</NavLink>
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="inline-flex items-center rounded-full bg-white p-1 shadow-[0_4px_18px_-8px_rgba(31,35,71,0.3)]" role="group" aria-label="Language">
          <Globe size={16} className="ml-2 mr-1 text-muted hidden sm:block" />
          {[
            ['en', 'English'],
            ['hi', 'हिंदी (Hinglish)'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setLang(key)}
              aria-pressed={lang === key}
              className={
                'px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition ' +
                (lang === key ? 'bg-brand text-white' : 'text-muted hover:text-ink')
              }
            >
              {label}
            </button>
          ))}
        </div>

        <button type="button" onClick={logout} className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink px-2 py-1.5 rounded-lg">
          <LogOut size={16} />
          <span className="hidden sm:inline">{t.logout}</span>
        </button>
      </div>
    </header>
  );
}
