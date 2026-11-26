import mongoose from 'mongoose';
import Bill from '../models/Bill.js';
import { analyzeWithGemini } from '../services/gemini.js';
import { normalizeAudit } from '../utils/audit.js';
import { SAMPLES } from '../data/samples.js';
import { HttpError, asyncHandler } from '../utils/http.js';

// Authorization rule used everywhere below: a bill is only visible to the user who owns it.
const findOwnBill = async (req) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(404, 'Bill not found.');
  const bill = await Bill.findOne({ _id: req.params.id, user: req.user._id });
  if (!bill) throw new HttpError(404, 'Bill not found.');
  return bill;
};

// POST /api/bills/analyze  (multipart form, field name "bill")
export const analyzeUpload = asyncHandler(async (req, res) => {
  if (!req.file) throw new HttpError(400, 'Please choose a bill photo or PDF.');

  const limit = Number(process.env.MAX_UPLOADS_PER_DAY) || 15;
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const used = await Bill.countDocuments({ user: req.user._id, source: 'upload', createdAt: { $gte: since } });
  if (used >= limit) throw new HttpError(429, `Daily limit reached (${limit} bills). Please try again tomorrow.`);

  const raw = await analyzeWithGemini({ buffer: req.file.buffer, mimeType: req.file.mimetype });
  const audit = normalizeAudit(raw);

  const bill = await Bill.create({
    ...audit,
    user: req.user._id,
    source: 'upload',
    fileName: String(req.file.originalname || '').slice(0, 120),
  });
  res.status(201).json(bill);
});

// POST /api/bills/sample/:key  (works without a Gemini key)
export const createSample = asyncHandler(async (req, res) => {
  const sample = SAMPLES[req.params.key];
  if (!sample) throw new HttpError(404, 'Sample not found.');

  const bill = await Bill.create({ ...normalizeAudit(sample), user: req.user._id, source: 'sample' });
  res.status(201).json(bill);
});

// GET /api/bills
export const listBills = asyncHandler(async (req, res) => {
  const bills = await Bill.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(100)
    .select('hospital patient source fileName totals createdAt');
  res.json(bills);
});

// GET /api/bills/:id
export const getBill = asyncHandler(async (req, res) => {
  res.json(await findOwnBill(req));
});

// DELETE /api/bills/:id
export const deleteBill = asyncHandler(async (req, res) => {
  const bill = await findOwnBill(req);
  await bill.deleteOne();
  res.json({ ok: true });
});
