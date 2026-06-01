import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api';

export default function Signup() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    onSubmit: async (values) => {
      try {
        await api.post('/auth/signup', values);
        toast.success('Signup successful! Please login.');
        navigate('/login');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Signup failed');
      }
    }
  });

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-5">
        <div className="card shadow-sm border-0 p-4">
          <h4 className="mb-3 text-center text-success">Signup</h4>
          <form onSubmit={formik.handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" name="name"
                value={formik.values.name} onChange={formik.handleChange} required />
            </div>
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
            <button type="submit" className="btn btn-success w-100">Signup</button>
          </form>
          <p className="text-center mt-3 mb-0">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
