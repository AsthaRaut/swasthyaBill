import { FileText } from 'lucide-react';
import { rupee } from '../utils/format.js';
import { useLang } from '../context/LangContext.jsx';

export default function BillPaper({ bill, file, scanning }) {
  const { t } = useLang();

  let content;
  if (file && file.kind === 'image') {
    content = <img src={file.url} alt="Your uploaded bill" className="w-full max-h-[420px] object-contain bg-white" />;
  } else if (file) {
    content = (
      <div className="h-[300px] grid place-items-center text-center px-6">
        <div>
          <FileText size={56} className="mx-auto text-brand" />
          <div className="mt-3 font-bold break-all">{file.name}</div>
        </div>
      </div>
    );
  } else if (bill) {
    content = (
      <div className="p-6 sm:p-8 text-[13px] leading-relaxed">
        <div className="text-center border-b border-dashed border-ink/20 pb-4">
          <div className="font-extrabold text-base">{bill.hospital}</div>
          <div className="text-muted">INPATIENT FINAL BILL</div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 py-4 border-b border-dashed border-ink/20">
          <div><span className="text-muted">{t.paper.patient}:</span> {bill.patient}</div>
          <div><span className="text-muted">{t.paper.billNo}:</span> {bill.billNo || '—'}</div>
        </div>
        <div className="py-3 space-y-2">
          {bill.items.map((item, i) => (
            <div key={i} className="flex justify-between gap-4">
              <span className="min-w-0">{item.name.en}</span>
              <span className="num font-semibold shrink-0">{rupee(item.billed)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between pt-3 border-t border-dashed border-ink/20 font-extrabold text-base">
          <span>{t.paper.total}</span>
          <span className="num">{rupee(bill.totals.billed)}</span>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="p-6 sm:p-8 space-y-3" aria-hidden="true">
        <div className="skeleton-line h-5 w-2/3 mx-auto" />
        <div className="skeleton-line h-3 w-1/3 mx-auto" />
        <div className="pt-4 space-y-3">
          {[80, 65, 90, 55, 75, 60].map((w, i) => (
            <div key={i} className="flex justify-between gap-6">
              <div className="skeleton-line h-3" style={{ width: `${w}%` }} />
              <div className="skeleton-line h-3 w-14" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-20px_rgba(31,35,71,0.35)] border border-brand/10">
      {content}
      {scanning && <div className="scanline" />}
    </div>
  );
}
