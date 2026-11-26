import Markdown from 'react-markdown';
import { Sparkles } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';

export default function AiSummary({ markdown }) {
  const { t } = useLang();
  if (!markdown) return null;

  return (
    <div className="mt-6 rounded-[28px] bg-peach-soft border border-peach/50 p-6 sm:p-7">
      <div className="flex items-center gap-2 font-bold text-brand-dark mb-3">
        <Sparkles size={18} /> {t.summaryTitle}
      </div>
      <div className="md text-[15px] text-ink/90">
        <Markdown>{markdown}</Markdown>
      </div>
    </div>
  );
}
