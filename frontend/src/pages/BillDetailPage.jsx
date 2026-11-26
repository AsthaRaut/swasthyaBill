import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import AuditReport from '../components/AuditReport.jsx';
import { api } from '../api.js';
import { useLang } from '../context/LangContext.jsx';
import { formatDate } from '../utils/format.js';

export default function BillDetailPage() {
  const { id } = useParams();
  const { t } = useLang();
  const [bill, setBill] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setBill(null);
    setError('');
    api.getBill(id).then(setBill).catch((err) => setError(err.message));
  }, [id]);

  return (
    <section className="pt-4 sm:pt-8">
      <Link to="/bills" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
        <ArrowLeft size={16} /> {t.back}
      </Link>

      {error && <p role="alert" className="mt-5 rounded-2xl bg-over-soft text-over-dark text-[15px] font-semibold px-4 py-3.5">{error}</p>}

      {!bill && !error && (
        <p className="mt-10 flex items-center gap-2 text-muted"><Loader2 size={18} className="animate-spin" /> {t.loading}</p>
      )}

      {bill && (
        <>
          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">{bill.hospital}</h1>
          <p className="mt-2 text-muted">
            {bill.patient ? `${bill.patient} · ` : ''}{formatDate(bill.createdAt)}
          </p>
          <AuditReport bill={bill} showStep={false} />
        </>
      )}
    </section>
  );
}
