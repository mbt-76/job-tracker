import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const PASSWORD_REGEX =
  /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [visible, setVisible] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  useEffect(() => setVisible(true), []);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setServerFieldErrors({});
    setFormError('');
    try {
      await registerUser(data.name, data.email, data.password, data.confirmPassword);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (err) {
      const payload = err.response?.data;
      if (payload?.errors?.length) {
        const map = {};
        payload.errors.forEach((e) => {
          map[e.field] = e.message;
        });
        setServerFieldErrors(map);
      } else {
        setFormError(payload?.message || 'Registration failed');
      }
    }
  };

  const pwd = watch('password');

  return (
    <div
      className={`mx-auto max-w-md px-4 py-12 transition-opacity duration-500 sm:px-6 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <h1 className="text-2xl font-bold text-slate-900">Create an account</h1>
      <p className="mt-1 text-sm text-slate-600">
        Already have an account?{' '}
        <Link className="font-medium text-indigo-600 hover:underline" to="/login">
          Sign in
        </Link>
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700">Name</label>
          <input
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoComplete="name"
            {...register('name', { required: 'Name is required' })}
          />
          {(errors.name || serverFieldErrors.name) && (
            <p className="mt-1 text-sm text-red-600">
              {errors.name?.message || serverFieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoComplete="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email',
              },
            })}
          />
          {(errors.email || serverFieldErrors.email) && (
            <p className="mt-1 text-sm text-red-600">
              {errors.email?.message || serverFieldErrors.email}
            </p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoComplete="new-password"
            {...register('password', {
              required: 'Password is required',
              pattern: {
                value: PASSWORD_REGEX,
                message:
                  'Min 8 chars with 1 uppercase, 1 number, and 1 special character',
              },
            })}
          />
          {(errors.password || serverFieldErrors.password) && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password?.message || serverFieldErrors.password}
            </p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Confirm password</label>
          <input
            type="password"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            autoComplete="new-password"
            {...register('confirmPassword', {
              required: 'Confirm your password',
              validate: (v) => v === pwd || 'Passwords must match',
            })}
          />
          {(errors.confirmPassword || serverFieldErrors.confirmPassword) && (
            <p className="mt-1 text-sm text-red-600">
              {errors.confirmPassword?.message || serverFieldErrors.confirmPassword}
            </p>
          )}
        </div>
        {formError && <p className="text-sm text-red-600">{formError}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:scale-[1.01] hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Creating account…' : 'Register'}
        </button>
      </form>
    </div>
  );
}
