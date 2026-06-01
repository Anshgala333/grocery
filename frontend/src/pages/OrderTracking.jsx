import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

const steps = ['Pending', 'Processing', 'Delivered'];

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get('/orders/my').then(res => {
      setOrder(res.data.find(o => o._id === id));
    });
  }, [id]);

  if (!order) return <p className="text-center mt-5">Loading...</p>;

  const currentStep = steps.indexOf(order.status);

  return (
    <>
      <Link to="/orders" className="btn btn-outline-secondary btn-sm mb-3">← Back to Orders</Link>
      <h4>Order #{order._id.slice(-6)}</h4>

      {/* Status Steps */}
      <div className="d-flex justify-content-between my-4">
        {steps.map((step, i) => (
          <div key={step} className="text-center flex-fill">
            <div
              className={`rounded-circle d-inline-flex align-items-center justify-content-center 
                ${i <= currentStep ? 'bg-success text-white' : 'bg-light text-muted border'}`}
              style={{ width: 40, height: 40, fontSize: 14 }}
            >
              {i <= currentStep ? '✓' : i + 1}
            </div>
            <div className="small mt-1">{step}</div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm p-3">
        <p><strong>Address:</strong> {order.address}</p>
        <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        <p><strong>Payment:</strong> Cash on Delivery</p>
        <hr />
        <table className="table table-sm">
          <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr key={i}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h5 className="text-end text-success">Total: ₹{order.total}</h5>
      </div>
    </>
  );
}
