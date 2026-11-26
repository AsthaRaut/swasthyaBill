import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { rupee } from '../utils/format.js';
import { useLang } from '../context/LangContext.jsx';

export default function ItemList({ items }) {
  const { lang, t } = useLang();

  return (
    <>
      <h2 className="mt-12 text-2xl font-extrabold tracking-tight">{t.items}</h2>
      <div className="mt-4 divide-y divide-brand/10 rounded-[28px] frost px-5 sm:px-8">
        {items.map((item, idx) => {
          const diff = item.billed - item.fair;
          const overcharged = diff > 0;
          return (
            <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 * idx, duration: 0.4 }} className="py-5 sm:py-6">
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <div className="min-w-0 flex-1 basis-56">
                  <div className="font-bold text-[17px] leading-snug">{item.name[lang]}</div>
                  <div className="mt-1 text-sm text-muted num">
                    {t.billedLbl} {rupee(item.billed)} · {t.fairLbl} {rupee(item.fair)}
                  </div>
                </div>

                {overcharged ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-over-soft text-over-dark font-bold text-sm px-3.5 py-1.5 whitespace-nowrap">
                    <AlertTriangle size={15} /> {t.overBadge(diff)}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-fair-soft text-fair-dark font-bold text-sm px-3.5 py-1.5 whitespace-nowrap">
                    <CheckCircle2 size={15} /> {t.fairBadge}
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink/80 max-w-2xl">{item.note[lang]}</p>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
