import { Router } from 'express';
import * as adminController from '../controllers/adminController';
import { authenticateAdmin } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { loginSchema } from '../validators/schemas';

const router = Router();

// Admin Auth
router.post('/auth/login', validate(loginSchema), adminController.adminLogin);
router.post('/auth/logout', adminController.adminLogout);
router.get('/auth/me', authenticateAdmin, adminController.adminMe);

// Protected Admin Portal Routes
router.use(authenticateAdmin);

router.get('/dashboard', adminController.getDashboard);
router.get('/orders', adminController.getOrders);
router.get('/orders/:id', adminController.getOrderById);
router.patch('/orders/:id/status', adminController.updateOrderStatus);
router.get('/products', adminController.getProducts);
router.post('/products', adminController.createProduct);
router.patch('/products/:id', adminController.updateProduct);
router.get('/analytics', adminController.getAnalytics);
router.get('/ingredients', adminController.getIngredients);
router.post('/ingredients', adminController.createIngredient);
router.patch('/ingredients/:id', adminController.updateIngredient);
router.delete('/ingredients/:id', adminController.deleteIngredient);

export default router;
