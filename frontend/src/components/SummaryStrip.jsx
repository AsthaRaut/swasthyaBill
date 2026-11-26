import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { rupee } from '../utils/format.js';
import { useLang } from '../context/LangContext.jsx';

export default function SummaryStrip({ totals, overCount }) {
  const { t } = useLang();

  return (
    <>
      <div className="frost rounded-[28px] overflow-hidden grid sm:grid-cols-3">
        <div className="p-6 sm:p-7">
          <div className="text-sm font-semibold text-muted">{t.billed}</div>
          <div className="num mt-2 text-4xl sm:text-[40px] font-extrabold">{rupee(totals.billed)}</div>
        </div>
        <div className="p-6 sm:p-7 sm:border-l border-t sm:border-t-0 border-brand/10">
          <div className="text-sm font-semibold text-muted">{t.fair}</div>
          <div className="num mt-2 text-4xl sm:text-[40px] font-extrabold text-fair-dark">{rupee(totals.fair)}</div>
        </div>
        <div className="p-6 sm:p-7 bg-over-soft sm:border-l border-t sm:border-t-0 border-over/15">
          <div className="text-sm font-semibold text-over-dark">{t.extra}</div>
          <div className="num mt-2 text-4xl sm:text-[40px] font-extrabold text-over-dark">{rupee(totals.extra)}</div>
        </div>
      </div>

      <p className="mt-4 text-[15px] text-muted flex flex-wrap items-center gap-x-3 gap-y-1">
        {overCount > 0 ? (
          <>
            <span className="inline-flex items-center gap-1.5 font-semibold text-over-dark">
              <AlertTriangle size={16} /> {t.overCount(overCount)}
            </span>
            <span>{t.saveLine(totals.extra)}</span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-semibold text-fair-dark">
            <CheckCircle2 size={16} /> {t.allFair}
          </span>
        )}
      </p>
    </>
  );
}
