import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const fetchCart = () => api.get('/cart').then(res => setCart(res.data));
  useEffect(() => { fetchCart(); }, []);

  const updateQty = async (productId, quantity) => {
    try {
      await api.put('/cart/update', { productId, quantity });
      fetchCart();
    } catch (err) {
      toast.error('Error updating cart');
    }
  };

  const remove = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`);
      fetchCart();
    } catch (err) {
      toast.error('Error removing item');
    }
  };

  const placeOrder = async () => {
    if (!address.trim()) return toast.error('Enter delivery address');
    try {
      await api.post('/orders', { address });
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error placing order');
    }
  };

  const total = cart.items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <>
      <h4 className="mb-3">🛒 Your Cart</h4>
      {cart.items.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <>
          <table className="table align-middle">
            <thead>
              <tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {cart.items.map(i => (
                <tr key={i.product?._id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img src={i.product?.image} alt="" width="45" height="45"
                        style={{ objectFit: 'cover', borderRadius: 6 }} />
                      {i.product?.name}
                    </div>
                  </td>
                  <td>₹{i.product?.price}</td>
                  <td>
                    <div className="d-flex align-items-center gap-1">
                      <button className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQty(i.product._id, i.quantity - 1)}>−</button>
                      <span className="px-2">{i.quantity}</span>
                      <button className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQty(i.product._id, i.quantity + 1)}>+</button>
                    </div>
                  </td>
                  <td>₹{i.product?.price * i.quantity}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => remove(i.product._id)}>✕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="card border-0 shadow-sm p-3 mt-3">
            <h5 className="text-success">Total: ₹{total}</h5>
            <input className="form-control mb-2" placeholder="Delivery Address"
              value={address} onChange={e => setAddress(e.target.value)} />
            <p className="text-muted small mb-2">💵 Payment: Cash on Delivery (COD)</p>
            <button className="btn btn-success" onClick={placeOrder}>Place Order</button>
          </div>
        </>
      )}
    </>
  );
}
