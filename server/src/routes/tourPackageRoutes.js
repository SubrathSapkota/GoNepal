import { Router } from 'express';
import { getTourPackages, getTourPackageBySlug } from '../controllers/tourPackageController.js';

const router = Router();
router.get('/', getTourPackages);
router.get('/:slug', getTourPackageBySlug);
export default router;
