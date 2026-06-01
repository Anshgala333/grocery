import { Router } from 'express';
import { getCart, addToCart, updateCart, removeFromCart } from '../controllers/cartController.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.get('/', auth, getCart);
router.post('/add', auth, addToCart);
router.put('/update', auth, updateCart);
router.delete('/:productId', auth, removeFromCart);

export default router;
