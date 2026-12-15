import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import LogoMark from '../components/landing/LogoMark';
import SocialAuthButtons, { OrDivider } from '../components/SocialAuthButtons';

const accountOptions = [
  { id: 'personal', label: 'Personal' },
  { id: 'business', label: 'Business' },
];

const inputClass =
  'h-12 w-full rounded-xl border border-[#cfd3d8] bg-white px-4 text-sm text-[#0e141b] outline-none transition placeholder:text-[#9aa3ad] focus:border-black focus:ring-4 focus:ring-black/10';

const LoginPage = () => {
  const [accountType, setAccountType] = useState('business');
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [formState, setFormState] = useState({ loading: false, error: '' });
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const updateField = (field) => (event) => {
    setCredentials((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormState({ loading: true, error: '' });

    try {
      await login({ ...credentials, accountType });
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (error) {
      setFormState({ loading: false, error: error.message || 'Unable to sign in' });
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#F5F5F5] px-5 py-12 font-[Nunito] text-[#0e141b] sm:px-8">
      <Link
        to="/"
        className="absolute left-5 top-6 z-20 flex items-center gap-2.5 sm:left-8 sm:top-8"
        aria-label="Spilight home"
      >
        <LogoMark />
        <span className="font-[Bangers] text-2xl tracking-wide">Spilight</span>
      </Link>

      <Link to="/" className="absolute right-5 top-7 z-20 text-sm font-semibold text-[#566270] transition hover:text-black sm:right-8 sm:top-9">
        Back to home
      </Link>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[460px] rounded-3xl border border-[#e0e0e0] bg-white p-6 sm:p-9"
      >
        <div className="mb-8 text-center">
          <h1 className="font-[Bangers] text-5xl font-normal leading-none tracking-wide text-black">Welcome back</h1>
          <p className="mt-3 text-sm leading-6 text-[#566270]">Sign in to manage your deployments and infrastructure.</p>
        </div>

        <div className="mb-7 grid grid-cols-2 rounded-full border border-[#cfd3d8] bg-[#F5F5F5] p-1" role="tablist" aria-label="Account type">
          {accountOptions.map((option) => {
            const selected = accountType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setAccountType(option.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                  selected ? 'bg-black text-white' : 'text-[#566270] hover:text-black'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <SocialAuthButtons accountType={accountType} mode="signin" />
        <OrDivider>or sign in with email</OrDivider>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-2 block text-sm font-bold text-[#0e141b]">
              {accountType === 'business' ? 'Work email' : 'Email address'}
            </label>
            <input
              id="login-email"
              type="email"
              value={credentials.email}
              onChange={updateField('email')}
              placeholder={accountType === 'business' ? 'you@company.com' : 'you@example.com'}
              className={inputClass}
              autoComplete="email"
              required
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-bold text-[#0e141b]">Password</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#566270] transition hover:text-black">Forgot password?</Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={credentials.password}
                onChange={updateField('password')}
                placeholder="Enter your password"
                className={`${inputClass} pr-12`}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#566270] transition hover:bg-[#F5F5F5] hover:text-black"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={showPassword ? 'M3 3l18 18M10.6 10.6A2 2 0 0012 14a2 2 0 001.4-3.4M9.9 4.9A10.5 10.5 0 0112 4.5c4.8 0 8.8 3.2 10.1 7.5a10.5 10.5 0 01-4.3 5.8M6.2 6.2A10.5 10.5 0 001.9 12c.8 2.7 2.9 4.9 5.5 6' : 'M2 12.3a1 1 0 010-.6C3.4 7.5 7.4 4.5 12 4.5s8.6 3 10 7.2a1 1 0 010 .6c-1.4 4.2-5.4 7.2-10 7.2s-8.6-3-10-7.2z'} />
                  {!showPassword && <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />}
                </svg>
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 text-sm text-[#566270]">
            <input type="checkbox" className="h-4 w-4 rounded border-[#cfd3d8] accent-black" />
            Keep me signed in on this device
          </label>

          {formState.error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {formState.error}
            </p>
          )}

          <button
            type="submit"
            disabled={formState.loading}
            className="flex h-12 w-full items-center justify-center rounded-full bg-black text-sm font-bold text-white transition hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {formState.loading ? 'Signing in…' : `Continue to ${accountType === 'business' ? 'business' : 'personal'} workspace`}
          </button>
        </form>

        <div className="my-7 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9aa3ad]">
          <span className="h-px flex-1 bg-[#e0e0e0]" />
          New to Spilight?
          <span className="h-px flex-1 bg-[#e0e0e0]" />
        </div>

        <Link
          to="/signup"
          className="flex h-11 w-full items-center justify-center rounded-full border border-[#cfd3d8] bg-white text-sm font-bold text-[#0e141b] transition hover:border-black"
        >
          Create an account
        </Link>

        <p className="mt-7 text-center text-xs leading-5 text-[#9aa3ad]">
          Protected by enterprise-grade encryption and secure session management.
        </p>
      </motion.section>
    </main>
  );
};

export default LoginPage;
