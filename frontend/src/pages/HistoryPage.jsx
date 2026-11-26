import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Loader2, Trash2 } from 'lucide-react';
import { api } from '../api.js';
import { useLang } from '../context/LangContext.jsx';
import { rupee, formatDate } from '../utils/format.js';

export default function HistoryPage() {
  const { t } = useLang();
  const [bills, setBills] = useState(null); // null = loading
  const [error, setError] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => {
    api
      .listBills()
      .then(setBills)
      .catch((err) => {
        setError(err.message);
        setBills([]);
      });
  }, []);

  const remove = async (id) => {
    try {
      await api.deleteBill(id);
      setBills((list) => list.filter((b) => b._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setConfirmId(null);
    }
  };

  return (
    <section className="pt-4 sm:pt-8">
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{t.historyTitle}</h1>

      {error && <p role="alert" className="mt-5 rounded-2xl bg-over-soft text-over-dark text-[15px] font-semibold px-4 py-3.5">{error}</p>}

      {bills === null && (
        <p className="mt-10 flex items-center gap-2 text-muted"><Loader2 size={18} className="animate-spin" /> {t.loading}</p>
      )}

      {bills && bills.length === 0 && !error && (
        <div className="mt-8 frost rounded-[28px] p-10 text-center">
          <FileText size={40} className="mx-auto text-brand" />
          <p className="mt-3 text-muted">{t.historyEmpty}</p>
          <Link to="/" className="mt-5 inline-block rounded-2xl bg-brand hover:bg-brand-dark text-white font-bold px-6 py-3.5 transition">
            {t.historyEmptyBtn}
          </Link>
        </div>
      )}

      <ul className="mt-8 space-y-4">
        {bills && bills.map((b) => (
          <li key={b._id} className="frost rounded-[24px] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div className="min-w-0 flex-1 basis-56">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-[17px] leading-snug">{b.hospital}</span>
                  <span className="rounded-full bg-brand-soft text-brand-dark text-xs font-bold px-2.5 py-1">
                    {b.source === 'sample' ? t.sample : t.uploaded}
                  </span>
                </div>
                <div className="mt-1 text-sm text-muted">
                  {b.patient ? `${b.patient} · ` : ''}{formatDate(b.createdAt)}
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm text-muted">{t.billedShort}</div>
                <div className="num text-2xl font-extrabold">{rupee(b.totals.billed)}</div>
                {b.totals.extra > 0 && (
                  <div className="num text-sm font-bold text-over-dark">{t.canSave} {rupee(b.totals.extra)}</div>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <Link to={`/bills/${b._id}`} className="rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-bold px-4 py-2.5 transition">
                {t.view}
              </Link>
              {confirmId === b._id ? (
                <>
                  <button type="button" onClick={() => remove(b._id)} className="rounded-xl bg-over text-white text-sm font-bold px-4 py-2.5">{t.sure}</button>
                  <button type="button" onClick={() => setConfirmId(null)} className="text-sm font-semibold text-muted hover:text-ink">{t.cancel}</button>
                </>
              ) : (
                <button type="button" onClick={() => setConfirmId(b._id)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-over-dark">
                  <Trash2 size={15} /> {t.del}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
