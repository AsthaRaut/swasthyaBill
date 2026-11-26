import multer from 'multer';
import { HttpError } from '../utils/http.js';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf'];

// The bill is kept in memory only, sent to Gemini, and never saved to disk.
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED.includes(file.mimetype)) return cb(null, true);
    cb(new HttpError(400, 'Only JPG, PNG, WEBP, HEIC or PDF files are allowed.'));
  },
});
