import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    name: { en: String, hi: String },
    billed: { type: Number, required: true },
    fair: { type: Number, required: true },
    note: { en: String, hi: String },
  },
  { _id: false }
);

const billSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    source: { type: String, enum: ['upload', 'sample'], default: 'upload' },
    fileName: { type: String, default: '' },
    hospital: String,
    patient: String,
    billNo: String,
    billDate: String,
    items: [itemSchema],
    totals: { billed: Number, fair: Number, extra: Number },
    summary: { en: String, hi: String }, // markdown
    message: { en: String, hi: String }, // text to say at the billing counter
  },
  { timestamps: true }
);

export default mongoose.model('Bill', billSchema);
