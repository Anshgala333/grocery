import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const statusColor = { Pending: 'warning', Processing: 'info', Delivered: 'success' };

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/my').then(res => setOrders(res.data));
  }, []);

  return (
    <>
      <h4 className="mb-3">📦 My Orders</h4>
      {orders.length === 0 ? (
        <p className="text-muted">No orders yet.</p>
      ) : (
        <div className="list-group">
          {orders.map(o => (
            <Link key={o._id} to={`/orders/${o._id}`}
              className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
              <div>
                <strong>Order #{o._id.slice(-6)}</strong>
                <br />
                <small className="text-muted">
                  {new Date(o.createdAt).toLocaleDateString()} · {o.items.length} items · ₹{o.total}
                </small>
              </div>
              <span className={`badge bg-${statusColor[o.status]}`}>{o.status}</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
