import { Router } from 'express';
import { getPreferences, savePreferences } from '../controllers/preferenceController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.use(protect);

router.get('/', getPreferences);
router.put('/', savePreferences);

export default router;
