import { HttpError } from './http.js';

const rupee = (n) => '₹' + Number(n).toLocaleString('en-IN');

const toNumber = (value) => {
  const n = Number(String(value ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

const text = (value, max = 300) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export const computeTotals = (items) => {
  const billed = items.reduce((sum, i) => sum + i.billed, 0);
  const fair = items.reduce((sum, i) => sum + i.fair, 0);
  return { billed, fair, extra: billed - fair };
};

const overcharged = (bill) =>
  bill.items.filter((i) => i.billed > i.fair).sort((a, b) => b.billed - b.fair - (a.billed - a.fair));

// Markdown summary used when the AI did not give one (and for the sample bills).
export function buildSummary(bill, lang) {
  const { billed, fair, extra } = bill.totals;
  const top = overcharged(bill).slice(0, 3);

  if (lang === 'hi') {
    if (extra <= 0) return 'Aapka bill overall **sahi** lag raha hai. Koi item normal rate se zyada nahi mila.';
    const lines = top.map((i) => `- **${i.name.hi}** normal rate se lagbhag **${rupee(i.billed - i.fair)}** zyada hai.`);
    return [
      `Aapka bill **${rupee(billed)}** ka hai. Sahi total lagbhag **${rupee(fair)}** hona chahiye, isliye aap lagbhag **${rupee(extra)}** bacha sakte hain.`,
      '',
      ...lines,
    ].join('\n');
  }

  if (extra <= 0) return 'Your bill looks **fair** overall. We did not find any item priced above the usual rates.';
  const lines = top.map((i) => `- **${i.name.en}** is about **${rupee(i.billed - i.fair)}** above the usual rate.`);
  return [
    `Your bill is **${rupee(billed)}**. A fair total looks closer to **${rupee(fair)}**, so you may be able to save about **${rupee(extra)}**.`,
    '',
    ...lines,
  ].join('\n');
}

// Polite message to say at the billing counter.
export function buildMessage(bill, lang) {
  const { billed, fair, extra } = bill.totals;
  const over = overcharged(bill);
  const who = bill.patient || 'the patient';

  if (lang === 'hi') {
    if (!over.length) {
      return `Namaste. Maine ${who} ke itemised bill (${rupee(billed)}) ko dekha hai. Kya aap final itemised statement aur rates ka likhit breakdown de sakte hain? Dhanyavaad.`;
    }
    const list = over.map((i) => `${i.name.hi} (lagbhag ${rupee(i.billed - i.fair)} zyada)`).join('; ');
    return `Namaste. Maine ${who} ke itemised bill (${rupee(billed)}) ko dekha hai. Kuch charges standard aur sarkari rate se zyada lag rahe hain: ${list}. Kul milakar yeh sahi rate se lagbhag ${rupee(extra)} upar hai. Kya aap in items ko dobara check karke bill ko lagbhag ${rupee(fair)} tak kam kar sakte hain? Kripya kaun se rate use hue, uska likhit breakdown bhi dein. Aapki madad ke liye dhanyavaad.`;
  }

  if (!over.length) {
    return `Namaste. I have gone through the itemised bill (${rupee(billed)}) for ${who}. Could you please share the final itemised statement along with a written breakdown of the rates used? Thank you.`;
  }
  const list = over.map((i) => `${i.name.en} (about ${rupee(i.billed - i.fair)} extra)`).join('; ');
  return `Namaste. I have gone through the itemised bill (${rupee(billed)}) for ${who}. A few charges look higher than the standard and government-notified rates: ${list}. In total this is about ${rupee(extra)} above the fair rate. Could you please review these items and revise the bill to around ${rupee(fair)}? I would also be grateful for a written breakdown of the rates used. Thank you for your help.`;
}

// Turns the raw AI (or sample) data into a clean, safe object that we can save.
// Totals and the counter message are always calculated here, never trusted from the AI.
export function normalizeAudit(raw) {
  const notBill = new HttpError(
    422,
    'This does not look like a hospital bill. Please upload a clear photo or PDF of an itemised bill.'
  );
  if (!raw || raw.isBill === false || !Array.isArray(raw.items)) throw notBill;

  const items = raw.items
    .map((i) => {
      const billed = Math.round(toNumber(i.billed));
      let fair = Math.round(toNumber(i.fair));
      if (!(fair > 0) || fair > billed) fair = billed;

      const nameEn = text(i.nameEn) || 'Bill item';
      const over = billed > fair;
      return {
        name: { en: nameEn, hi: text(i.nameHi) || nameEn },
        billed,
        fair,
        note: {
          en: text(i.noteEn) || (over ? 'This looks higher than the usual rate.' : 'This looks like a fair price.'),
          hi: text(i.noteHi) || (over ? 'Yeh normal rate se zyada lag raha hai.' : 'Yeh sahi price lag raha hai.'),
        },
      };
    })
    .filter((i) => i.billed > 0)
    .slice(0, 25);

  if (!items.length) throw notBill;

  const bill = {
    hospital: text(raw.hospital) || 'Hospital',
    patient: text(raw.patient) || '',
    billNo: text(raw.billNo),
    billDate: text(raw.billDate),
    items,
    totals: computeTotals(items),
  };

  return {
    ...bill,
    summary: {
      en: text(raw.summaryEn, 1500) || buildSummary(bill, 'en'),
      hi: text(raw.summaryHi, 1500) || buildSummary(bill, 'hi'),
    },
    message: { en: buildMessage(bill, 'en'), hi: buildMessage(bill, 'hi') },
  };
}
