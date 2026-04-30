import { Router } from 'express';
import { getAccommodations, getAccommodationById } from '../controllers/accommodationController.js';

const router = Router();
router.get('/', getAccommodations);
router.get('/:id', getAccommodationById);
export default router;
