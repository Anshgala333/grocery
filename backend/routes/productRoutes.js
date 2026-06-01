import { Router } from 'express';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { adminAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', getProducts);
router.post('/', adminAuth, addProduct);
router.put('/:id', adminAuth, updateProduct);
router.delete('/:id', adminAuth, deleteProduct);

export default router;
