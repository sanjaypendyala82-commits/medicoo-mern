import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);

  const from = location.state?.from?.pathname || '/admin/dashboard';

  const onSubmit = async (data) => {
    setError(null);
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-display text-2xl font-semibold text-paper">Sarathi Overseas</h1>
          <p className="text-paper/60 text-sm mt-1">Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl p-6 sm:p-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-ink block mb-1.5">Email</label>
            <input type="email" className="input" {...register('email', { required: 'Email is required' })} />
            {errors.email && <p className="text-xs text-oxblood mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-ink block mb-1.5">Password</label>
            <input type="password" className="input" {...register('password', { required: 'Password is required' })} />
            {errors.password && <p className="text-xs text-oxblood mt-1">{errors.password.message}</p>}
          </div>

          {error && <p className="text-sm text-oxblood">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-oxblood text-paper font-medium px-6 py-3 hover:bg-oxblood-dark transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
