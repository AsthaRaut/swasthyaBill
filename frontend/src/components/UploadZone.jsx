import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';

const SAMPLE_KEYS = ['dengue', 'maternity', 'appendix'];

export default function UploadZone({ activeSample, busy, onFile, onSample }) {
  const { t } = useLang();
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  return (
    <section className="mt-9">
      <div className="text-xs font-bold uppercase tracking-[0.14em] text-muted mb-3">
        {t.step1} · {t.s1}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          if (!busy) onFile(e.dataTransfer.files && e.dataTransfer.files[0]);
        }}
        className={'rounded-[28px] border-2 border-dashed px-6 py-10 sm:py-12 text-center transition frost ' + (drag ? 'drop-active' : 'border-brand/30')}
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-peach-soft grid place-items-center text-brand">
          <Upload size={28} />
        </div>
        <h2 className="mt-4 text-xl sm:text-2xl font-bold">{t.uploadTitle}</h2>
        <p className="mt-1.5 text-[15px] text-muted max-w-md mx-auto">{t.uploadHint}</p>

        <input
          id="bill-file"
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf"
          className="sr-only"
          onChange={(e) => {
            onFile(e.target.files && e.target.files[0]);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current && inputRef.current.click()}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-bold px-7 py-4 text-base shadow-[0_12px_28px_-10px_rgba(79,70,184,0.8)] transition active:scale-[0.99]"
        >
          <Upload size={18} /> {t.uploadBtn}
        </button>
      </div>

      <div className="mt-5">
        <div className="text-sm font-semibold text-muted mb-2.5">{t.sampleLead}</div>
        <div className="flex flex-wrap gap-2.5">
          {SAMPLE_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              disabled={busy}
              onClick={() => onSample(key)}
              className={
                'text-left rounded-full px-4 py-2.5 text-sm font-semibold border transition hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 ' +
                (activeSample === key
                  ? 'bg-brand text-white border-brand'
                  : 'bg-white text-ink border-brand/20 hover:border-brand shadow-[0_6px_18px_-10px_rgba(31,35,71,0.4)]')
              }
            >
              {t.pills[key]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
