import { Router } from 'express';
import { placeOrder, getMyOrders, getAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import { auth, adminAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', auth, placeOrder);
router.get('/my', auth, getMyOrders);
router.get('/all', adminAuth, getAllOrders);
router.put('/:id/status', adminAuth, updateOrderStatus);

export default router;
