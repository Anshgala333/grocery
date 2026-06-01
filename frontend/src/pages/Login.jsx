import { useContext } from 'react';
import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api';
import { AuthContext } from '../AuthContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    onSubmit: async (values) => {
      try {
        const res = await api.post('/auth/login', values);
        login(res.data.user);
        toast.success('Login successful!');
        navigate(res.data.user.role === 'admin' ? '/admin/orders' : '/');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Login failed');
      }
    }
  });

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-5">
        <div className="card shadow-sm border-0 p-4">
          <h4 className="mb-3 text-center text-success">Login</h4>
          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" name="email"
                value={formik.values.email} onChange={formik.handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" name="password"
                value={formik.values.password} onChange={formik.handleChange} required />
            </div>
            <button type="submit" className="btn btn-success w-100">Login</button>
          </form>
          <p className="text-center mt-3 mb-0">
            Don't have an account? <Link to="/signup">Signup</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
