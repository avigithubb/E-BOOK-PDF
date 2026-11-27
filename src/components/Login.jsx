import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { FormShell, Field } from '../_shared/PageBits';
import { readingImg } from '../_shared/assets'; 

export function Login() {
  const { login, message } = useAuth?.() || { login: () => {}, message: null };
  const [data, setData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setLocalError('');
    try {
      await login(data.email, data.password);
    } catch (err) {
      setLocalError('Unable to sign in. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormShell
      title="Welcome Back"
      copy={<img src={readingImg} alt="Reading img" className=''/>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h2 className="serif text-2xl font-semibold text-[#102a43]">Sign in to EPDF</h2>
          <p className="mt-1 text-xs text-[#5d7287]">Enter your student account details below.</p>
        </div>

        {(message || localError) && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-semibold text-rose-700">
            {message || localError}
          </div>
        )}

        <Field
          label="Email address"
          name="email"
          type="email"
          placeholder="e.g. yourname@university.edu"
          value={data.email}
          onChange={handleChange}
          required
        />

        <div className="relative">
          <Field
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={data.password}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[38px] text-[#7195b2] hover:text-[#102a43]"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[#5d7287]">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded text-[#1769aa] focus:ring-[#1769aa]" />
            Remember me
          </label>
          <Link to="/contact-us" className="text-[#1769aa] hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="focus flex w-full items-center justify-center gap-2 rounded-full bg-[#183b3b] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa] disabled:opacity-60"
        >
          <LogIn size={16} />
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="pt-2 text-center text-xs text-[#5d7287]">
          Don’t have an account yet?{' '}
          <Link to="/signup" className="font-bold text-[#1769aa] hover:underline inline-flex items-center gap-1">
            Create an account <ArrowRight size={13} />
          </Link>
        </p>
      </form>
    </FormShell>
  );
}

export default Login;