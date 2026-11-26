import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import UploadZone from '../components/UploadZone.jsx';
import ScanStage from '../components/ScanStage.jsx';
import AuditReport from '../components/AuditReport.jsx';
import useBillScan from '../hooks/useBillScan.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useLang } from '../context/LangContext.jsx';
import { api } from '../api.js';

const MAX_BYTES = 8 * 1024 * 1024;
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf'];
const PREVIEWABLE = ['image/jpeg', 'image/png', 'image/webp'];

export default function CheckerPage() {
  const { user } = useAuth();
  const { t } = useLang();
  const { bill, file, phase, error, setError, run, reset } = useBillScan();
  const [sampleKey, setSampleKey] = useState(null);
  const reportRef = useRef(null);

  const busy = phase >= 0 && phase < 3;

  useEffect(() => {
    if (phase === 3 && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [phase]);

  const handleFile = (f) => {
    if (!f) return;
    if (!TYPES.includes(f.type)) return setError(t.badFile);
    if (f.size > MAX_BYTES) return setError(t.bigFile);

    setSampleKey(null);
    const preview = PREVIEWABLE.includes(f.type)
      ? { kind: 'image', url: URL.createObjectURL(f), name: f.name }
      : { kind: 'file', name: f.name };
    run(() => api.analyze(f), preview);
  };

  const handleSample = (key) => {
    setSampleKey(key);
    run(() => api.sample(key), null);
  };

  const handleReset = () => {
    setSampleKey(null);
    reset();
  };

  return (
    <>
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="pt-4 sm:pt-8">
        <p className="text-sm font-semibold text-brand">{t.greeting(user.name)}</p>
        <h1 className="mt-1 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]" style={{ textWrap: 'balance' }}>
          {t.heroH}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-muted max-w-xl">{t.heroP}</p>
      </motion.section>

      <UploadZone activeSample={sampleKey} busy={busy} onFile={handleFile} onSample={handleSample} />

      {error && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-2xl bg-over-soft text-over-dark text-[15px] font-semibold px-4 py-3.5">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" /> {error}
        </p>
      )}

      {phase >= 0 && <ScanStage bill={bill} file={file} phase={phase} onReset={handleReset} />}
      {bill && phase === 3 && <AuditReport ref={reportRef} bill={bill} />}
    </>
  );
}
