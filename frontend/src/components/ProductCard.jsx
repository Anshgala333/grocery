import { useContext } from 'react';
import { AuthContext } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';

export default function ProductCard({ product }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const addToCart = async () => {
    if (!user) return navigate('/login');
    try {
      await api.post('/cart/add', { productId: product._id, quantity: 1 });
      toast.success('Added to cart!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: 180, objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title mb-1">{product.name}</h6>
        <span className="badge bg-light text-dark mb-2" style={{ width: 'fit-content' }}>
          {product.category}
        </span>
        <p className="fw-bold text-success mt-auto mb-2">₹{product.price}/kg</p>
        {(!user || user.role !== 'admin') && (
          <button className="btn btn-success btn-sm" onClick={addToCart}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
