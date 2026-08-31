import { Router } from 'express';
import { getMechanics } from '../controllers/mechanicController.js';
const router = Router();
router.get('/', getMechanics);
export default router;
