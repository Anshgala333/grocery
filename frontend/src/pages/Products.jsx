import { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  let filtered = category === 'all'
    ? products
    : products.filter(p => p.category === category);

  if (sort === 'low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <>
      <h4 className="mb-3">🥬 Fresh Groceries</h4>
      <div className="d-flex gap-2 mb-3">
        <select className="form-select w-auto" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="fruit">Fruits</option>
          <option value="vegetable">Vegetables</option>
        </select>
        <select className="form-select w-auto" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>
      <div className="row g-3">
        {filtered.map(p => (
          <div key={p._id} className="col-6 col-md-4 col-lg-3">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </>
  );
}
