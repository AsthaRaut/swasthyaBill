import { Router } from 'express';
import User from '../models/User.js';
import Bill from '../models/Bill.js';
import { protect, authorize } from '../middleware/auth.js';
import { asyncHandler } from '../utils/http.js';

const router = Router();

// Only users with role "admin" can open this. See README to make yourself admin.
router.get(
  '/stats',
  protect,
  authorize('admin'),
  asyncHandler(async (req, res) => {
    const [users, bills] = await Promise.all([User.countDocuments(), Bill.countDocuments()]);
    res.json({ users, bills });
  })
);

export default router;
