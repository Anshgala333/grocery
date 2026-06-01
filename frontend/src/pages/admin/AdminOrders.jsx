import { useState, useEffect } from 'react';
import api from '../../api';
import { toast } from 'react-toastify';

const statusColor = { Pending: 'warning', Processing: 'info', Delivered: 'success' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => api.get('/orders/all').then(res => setOrders(res.data));
  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success('Status updated');
      fetchOrders();
    } catch (err) {
      toast.error('Error updating status');
    }
  };

  return (
    <>
      <h4 className="mb-3">📋 All Orders (Admin)</h4>
      {orders.length === 0 ? (
        <p className="text-muted">No orders yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Address</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td><small>#{o._id.slice(-6)}</small></td>
                  <td>
                    {o.user?.name}
                    <br /><small className="text-muted">{o.user?.email}</small>
                  </td>
                  <td>
                    <small>{o.items.map(i => `${i.name} ×${i.quantity}`).join(', ')}</small>
                  </td>
                  <td>₹{o.total}</td>
                  <td><small>{o.address}</small></td>
                  <td>
                    <span className={`badge bg-${statusColor[o.status]}`}>{o.status}</span>
                  </td>
                  <td>
                    <select className="form-select form-select-sm" value={o.status}
                      onChange={e => updateStatus(o._id, e.target.value)}>
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
