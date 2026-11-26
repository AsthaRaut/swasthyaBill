import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { HttpError, asyncHandler } from '../utils/http.js';

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// "+91 98765 43210" -> "9876543210"
const cleanMobile = (value) => String(value || '').replace(/\D/g, '').slice(-10);

const publicUser = (u) => ({ id: u._id, name: u.name, mobile: u.mobile, role: u.role });

export const register = asyncHandler(async (req, res) => {
  const name = String(req.body.name || '').trim();
  const mobile = cleanMobile(req.body.mobile);
  const password = String(req.body.password || '');

  if (name.length < 2) throw new HttpError(400, 'Please enter your name.');
  if (!/^[6-9]\d{9}$/.test(mobile)) throw new HttpError(400, 'Enter a valid 10 digit mobile number.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');

  if (await User.findOne({ mobile })) throw new HttpError(409, 'This mobile number is already registered. Please log in.');

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, mobile, password: hashed });

  res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const mobile = cleanMobile(req.body.mobile);
  const password = String(req.body.password || '');

  const user = await User.findOne({ mobile }).select('+password');
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) throw new HttpError(401, 'Mobile number or password is wrong.');

  res.json({ token: signToken(user._id), user: publicUser(user) });
});

export const me = (req, res) => res.json({ user: publicUser(req.user) });
