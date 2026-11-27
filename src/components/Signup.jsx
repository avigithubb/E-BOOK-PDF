import React, { useState } from 'react';
import { Eye, EyeOff, UserPlus, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { FormShell, Field } from '../_shared/PageBits';

export function Signup() {
  const [data, setData] = useState({
    fullname: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const { login } = useAuth?.() || { login: () => {} };
  const navigate = useNavigate();

  const isPasswordMatch = data.password && data.confirmPassword && data.password === data.confirmPassword;
  const isPasswordMismatch = data.password && data.confirmPassword && data.password !== data.confirmPassword;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.password !== data.confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('https://avle30zmf0.execute-api.ap-south-1.amazonaws.com/Prod/add-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.fullname,
          email: data.email,
          username: data.username,
          password: data.password,
          user_img: '',
        }),
      });

      const responseData = await res.json();
      if (responseData?.message === 'success' || responseData?.status === 'success') {
        if (login) {
          await login(data.email, data.password);
        } else {
          navigate('/login');
        }
      } else {
        setErrorMsg(responseData?.message || 'Unable to create account. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Registration failed. Please check your internet connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormShell
      eyebrow="Join the Reading Room"
      title="Create your student profile."
      copy="Organize all your RDVV previous year question papers, handwritten lecture notes, and study materials in one place."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h2 className="serif text-2xl font-semibold text-[#102a43]">Sign up for EPDF</h2>
          <p className="mt-1 text-xs text-[#5d7287]">Enter your information to register.</p>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700">
            <AlertCircle size={16} />
            {errorMsg}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Full name"
            name="fullname"
            placeholder="e.g. Alex Kumar"
            value={data.fullname}
            onChange={handleChange}
            required
          />
          <Field
            label="Username"
            name="username"
            placeholder="e.g. alex_rdvv"
            value={data.username}
            onChange={handleChange}
            required
          />
        </div>

        <Field
          label="Email address"
          name="email"
          type="email"
          placeholder="yourname@university.edu"
          value={data.email}
          onChange={handleChange}
          required
        />

        <div className="relative">
          <Field
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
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

        <div>
          <Field
            label="Confirm Password"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            placeholder="Re-enter password"
            value={data.confirmPassword}
            onChange={handleChange}
            required
          />
          {isPasswordMatch && (
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={13} /> Passwords match
            </p>
          )}
          {isPasswordMismatch && (
            <p className="mt-1 text-xs font-semibold text-rose-600">Passwords do not match</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="focus mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#183b3b] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1769aa] disabled:opacity-60"
        >
          <UserPlus size={16} />
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="pt-2 text-center text-xs text-[#5d7287]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#1769aa] hover:underline inline-flex items-center gap-1">
            Sign in <ArrowRight size={13} />
          </Link>
        </p>
      </form>
    </FormShell>
  );
}

export default Signup;