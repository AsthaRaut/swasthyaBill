import { useState } from 'react';
import { Check, Copy, MessageSquareText } from 'lucide-react';
import { useLang } from '../context/LangContext.jsx';

export default function ActionCard({ message }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(message);
      ok = true;
    } catch {
      try {
        const box = document.getElementById('msg-box');
        box.focus();
        box.select();
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="mt-12 rounded-[28px] p-6 sm:p-9 text-white" style={{ background: 'linear-gradient(135deg,#2B2766 0%,#4F46B8 100%)', boxShadow: '0 24px 50px -22px rgba(43,39,102,0.75)' }}>
      <div className="flex items-center gap-2.5">
        <MessageSquareText size={20} className="text-peach" />
        <span className="font-bold text-lg">{t.actionTitle}</span>
      </div>
      <p className="mt-1.5 text-white/75 text-[15px]">{t.actionSub}</p>

      <textarea id="msg-box" readOnly value={message} rows={7} className="mt-5 w-full rounded-2xl bg-white text-ink text-[15px] leading-relaxed p-4 sm:p-5 outline-none resize-none" />

      <button type="button" onClick={copy} className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-peach hover:bg-[#ffa970] text-ink font-bold px-6 py-3.5 transition active:scale-[0.99]">
        {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? t.copied : t.copy}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? t.copied : ''}</span>
    </div>
  );
}
