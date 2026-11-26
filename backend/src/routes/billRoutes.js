import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { analyzeUpload, createSample, listBills, getBill, deleteBill } from '../controllers/billController.js';

const router = Router();

router.use(protect); // every bill route needs a logged-in user

router.get('/', listBills);
router.post('/analyze', upload.single('bill'), analyzeUpload);
router.post('/sample/:key', createSample);
router.get('/:id', getBill);
router.delete('/:id', deleteBill);

export default router;
