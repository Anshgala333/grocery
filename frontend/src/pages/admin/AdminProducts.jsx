import { useState, useEffect } from 'react';
import api from '../../api';
import { toast } from 'react-toastify';

const empty = { name: '', price: '', category: 'fruit', image: '', stock: 100 };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ ...empty });
  const [editId, setEditId] = useState(null);

  const fetchProducts = () => api.get('/products').then(res => setProducts(res.data));
  useEffect(() => { fetchProducts(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const data = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (editId) {
        await api.put(`/products/${editId}`, data);
        toast.success('Product updated');
      } else {
        await api.post('/products', data);
        toast.success('Product added');
      }
      setForm({ ...empty });
      setEditId(null);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const startEdit = p => {
    setForm({ name: p.name, price: p.price, category: p.category, image: p.image, stock: p.stock });
    setEditId(p._id);
  };

  const deleteProduct = async id => {
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch (err) {
      toast.error('Error deleting product');
    }
  };

  return (
    <>
      <h4 className="mb-3">🛍️ Manage Products (Admin)</h4>

      {/* Add / Edit Form */}
      <div className="card border-0 shadow-sm p-3 mb-4">
        <h6>{editId ? 'Edit Product' : 'Add New Product'}</h6>
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-md-3">
              <input className="form-control" name="name" placeholder="Name"
                value={form.name} onChange={handleChange} required />
            </div>
            <div className="col-md-2">
              <input className="form-control" name="price" type="number" placeholder="Price (₹)"
                value={form.price} onChange={handleChange} required />
            </div>
            <div className="col-md-2">
              <select className="form-select" name="category" value={form.category} onChange={handleChange}>
                <option value="fruit">Fruit</option>
                <option value="vegetable">Vegetable</option>
              </select>
            </div>
            <div className="col-md-3">
              <input className="form-control" name="image" placeholder="Image URL"
                value={form.image} onChange={handleChange} required />
            </div>
            <div className="col-md-1">
              <input className="form-control" name="stock" type="number" placeholder="Stock"
                value={form.stock} onChange={handleChange} />
            </div>
            <div className="col-md-1">
              <button className="btn btn-success w-100">{editId ? 'Save' : 'Add'}</button>
            </div>
          </div>
          {editId && (
            <button type="button" className="btn btn-link btn-sm mt-1 p-0"
              onClick={() => { setForm({ ...empty }); setEditId(null); }}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {/* Product Table */}
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr><th>Image</th><th>Name</th><th>Price</th><th>Category</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id}>
                <td>
                  <img src={p.image} alt="" width="45" height="45"
                    style={{ objectFit: 'cover', borderRadius: 6 }} />
                </td>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-1" onClick={() => startEdit(p)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
