import { Router } from 'express';
import * as adminController from '../controllers/adminController';

const router = Router();

router.get('/dashboard', adminController.getDashboard);
router.get('/orders', adminController.getOrders);
router.get('/orders/:id', adminController.getOrderById);

export default router;
