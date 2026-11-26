import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    mobile: { type: String, required: true, unique: true, match: [/^[6-9]\d{9}$/, 'Enter a valid 10 digit mobile number.'] },
    password: { type: String, required: true, select: false }, // bcrypt hash, never returned by default
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
