import { Router } from 'express';
import { getPlaces, getPlaceById } from '../controllers/placeController.js';

const router = Router();
router.get('/', getPlaces);
router.get('/:id', getPlaceById);
export default router;
