import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#e8f5e9' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold text-success" to="/">🛒 FreshCart</Link>
        <div className="d-flex align-items-center gap-3">
          <Link className="nav-link" to="/">Products</Link>

          {user ? (
            <>
              {user.role === 'admin' ? (
                <>
                  <Link className="nav-link" to="/admin/orders">Orders</Link>
                  <Link className="nav-link" to="/admin/products">Manage Products</Link>
                </>
              ) : (
                <>
                  <Link className="nav-link" to="/cart">🛒 Cart</Link>
                  <Link className="nav-link" to="/orders">My Orders</Link>
                </>
              )}
              <span className="text-muted small">Hi, {user.name}</span>
              <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-success btn-sm" to="/login">Login</Link>
              <Link className="btn btn-success btn-sm" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
