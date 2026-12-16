import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUserCheck } from 'react-icons/fa';
import { useAuthStore } from '../store/useAuthStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login(email, password);
    if (result.success) {
      navigate('/products');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-xl space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto text-xl">
          <FaUserCheck />
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-white">Welcome Back</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Sign in to access your account
        </p>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-100 dark:bg-red-900/30 rounded-xl text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
            Email Address
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-3.5 text-gray-400 text-sm" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
            Password
          </label>
          <div className="relative">
            <FaLock className="absolute left-4 top-3.5 text-gray-400 text-sm" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-500/20 cursor-pointer mt-2"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 dark:text-gray-400">
        Don't have an account?{' '}
        <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
          Sign Up
        </Link>
      </p>
    </div>
  );
}