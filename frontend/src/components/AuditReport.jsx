import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import SummaryStrip from './SummaryStrip.jsx';
import AiSummary from './AiSummary.jsx';
import ItemList from './ItemList.jsx';
import ActionCard from './ActionCard.jsx';
import { useLang } from '../context/LangContext.jsx';

const AuditReport = forwardRef(function AuditReport({ bill, showStep = true }, ref) {
  const { lang, t } = useLang();
  const overCount = bill.items.filter((i) => i.billed > i.fair).length;

  return (
    <motion.section ref={ref} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-14 scroll-mt-6">
      {showStep && (
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted mb-3">
          {t.step3} · {t.s3}
        </div>
      )}
      <SummaryStrip totals={bill.totals} overCount={overCount} />
      <AiSummary markdown={bill.summary && bill.summary[lang]} />
      <ItemList items={bill.items} />
      <ActionCard message={bill.message && bill.message[lang]} />
      <p className="mt-6 text-xs text-muted leading-relaxed max-w-2xl">{t.disclaimer}</p>
    </motion.section>
  );
});

export default AuditReport;
