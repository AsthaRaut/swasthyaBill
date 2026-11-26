import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import BillPaper from './BillPaper.jsx';
import { useLang } from '../context/LangContext.jsx';

export default function ScanStage({ bill, file, phase, onReset }) {
  const { t } = useLang();

  return (
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mt-12">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
          {t.step2} · {t.s2}
        </div>
        <button type="button" onClick={onReset} className="flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
          <X size={15} /> {t.startOver}
        </button>
      </div>

      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-3 min-w-0">
          <BillPaper bill={bill} file={file} scanning={phase < 3} />
        </div>

        <div className="md:col-span-2 min-w-0 md:pt-6">
          <ol className="space-y-4">
            {t.phases.map((label, i) => {
              const state = phase > i ? 'done' : phase === i ? 'active' : 'wait';
              return (
                <li key={i} className={'flex items-start gap-3 transition-opacity ' + (state === 'wait' ? 'opacity-35' : 'opacity-100')}>
                  <span className={'mt-0.5 grid place-items-center w-7 h-7 rounded-full shrink-0 ' + (state === 'done' ? 'bg-brand text-white' : 'bg-brand-soft text-brand')}>
                    {state === 'done' ? (
                      <Check size={16} strokeWidth={2.8} />
                    ) : (
                      <span className={'w-2.5 h-2.5 rounded-full bg-brand ' + (state === 'active' ? 'breathe' : '')} />
                    )}
                  </span>
                  <span className={'text-[15px] leading-snug ' + (state === 'active' ? 'font-bold' : 'font-medium')}>{label}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </motion.section>
  );
}
