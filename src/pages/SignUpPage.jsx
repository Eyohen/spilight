import { useState } from 'react';
import { Link } from 'react-router-dom';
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
const labelClass = 'mb-2 block text-sm font-bold text-[#0e141b]';
const eyeButtonClass =
  'absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#566270] transition hover:bg-[#F5F5F5] hover:text-black';

const SignUpPage = () => {
  const { register } = useAuth();
  const [accountType, setAccountType] = useState('business');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [formState, setFormState] = useState({ loading: false, error: '', success: '' });

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormState({ loading: true, error: '', success: '' });

    if (formData.password !== formData.confirmPassword) {
      setFormState({ loading: false, error: 'Passwords do not match.', success: '' });
      return;
    }

    try {
      const registrationData = { ...formData };
      delete registrationData.confirmPassword;
      await register({ ...registrationData, accountType });
      setFormState({
        loading: false,
        error: '',
        success: 'Account created. Check your email to verify your account.',
      });
      setFormData({ firstName: '', lastName: '', businessName: '', email: '', password: '', confirmPassword: '' });
    } catch (error) {
      setFormState({ loading: false, error: error.message, success: '' });
    }
  };

  const eyePath = (visible) =>
    visible
      ? 'M3 3l18 18M10.6 10.6A2 2 0 0012 14a2 2 0 001.4-3.4M9.9 4.9A10.5 10.5 0 0112 4.5c4.8 0 8.8 3.2 10.1 7.5a10.5 10.5 0 01-4.3 5.8M6.2 6.2A10.5 10.5 0 001.9 12c.8 2.7 2.9 4.9 5.5 6'
      : 'M2 12.3a1 1 0 010-.6C3.4 7.5 7.4 4.5 12 4.5s8.6 3 10 7.2a1 1 0 010 .6c-1.4 4.2-5.4 7.2-10 7.2s-8.6-3-10-7.2z';

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#F5F5F5] px-5 py-24 font-[Nunito] text-[#0e141b] sm:px-8">
      <Link to="/" className="absolute left-5 top-6 z-20 flex items-center gap-2.5 sm:left-8 sm:top-8" aria-label="Spilight home">
        <LogoMark />
        <span className="font-[Bangers] text-2xl tracking-wide">Spilight</span>
      </Link>

      <Link to="/login" className="absolute right-5 top-7 z-20 text-sm font-semibold text-[#566270] transition hover:text-black sm:right-8 sm:top-9">
        Sign in
      </Link>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[560px] rounded-3xl border border-[#e0e0e0] bg-white p-6 sm:p-9"
      >
        <div className="mb-7 text-center">
          <h1 className="font-[Bangers] text-5xl font-normal leading-none tracking-wide text-black">Start building with Spilight</h1>
          <p className="mt-3 text-sm leading-6 text-[#566270]">Set up a secure account and deploy your first service.</p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-full border border-[#cfd3d8] bg-[#F5F5F5] p-1" role="tablist" aria-label="Account type">
          {accountOptions.map((option) => {
            const selected = accountType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setAccountType(option.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all ${selected ? 'bg-black text-white' : 'text-[#566270] hover:text-black'}`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <SocialAuthButtons accountType={accountType} mode="signup" />
        <OrDivider>or sign up with email</OrDivider>

        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-name" className={labelClass}>
              {accountType === 'business' ? 'Contact name' : 'First name'}
            </label>
            <input id="signup-name" type="text" value={formData.firstName} onChange={updateField('firstName')} placeholder={accountType === 'business' ? 'Jane Smith' : 'Jane'} autoComplete="name" required className={inputClass} />
          </div>

          {accountType === 'personal' && (
            <div>
              <label htmlFor="signup-last-name" className={labelClass}>Last name</label>
              <input id="signup-last-name" type="text" value={formData.lastName} onChange={updateField('lastName')} placeholder="Smith" autoComplete="family-name" required className={inputClass} />
            </div>
          )}

          {accountType === 'business' && (
            <div>
              <label htmlFor="signup-business" className={labelClass}>Business name</label>
              <input id="signup-business" type="text" value={formData.businessName} onChange={updateField('businessName')} placeholder="Acme Inc." autoComplete="organization" required className={inputClass} />
            </div>
          )}

          <div>
            <label htmlFor="signup-email" className={labelClass}>{accountType === 'business' ? 'Work email' : 'Email address'}</label>
            <input id="signup-email" type="email" value={formData.email} onChange={updateField('email')} placeholder={accountType === 'business' ? 'you@company.com' : 'you@example.com'} autoComplete="email" required className={inputClass} />
          </div>

          <div>
            <label htmlFor="signup-password" className={labelClass}>Password</label>
            <div className="relative">
              <input id="signup-password" type={showPassword ? 'text' : 'password'} value={formData.password} onChange={updateField('password')} placeholder="Minimum 8 characters" autoComplete="new-password" minLength="8" required className={`${inputClass} pr-12`} />
              <button type="button" onClick={() => setShowPassword((current) => !current)} className={eyeButtonClass} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={eyePath(showPassword)} />
                  {!showPassword && <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />}
                </svg>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="signup-confirm-password" className={labelClass}>Confirm password</label>
            <div className="relative">
              <input id="signup-confirm-password" type={showConfirmPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={updateField('confirmPassword')} placeholder="Re-enter your password" autoComplete="new-password" minLength="8" required className={`${inputClass} pr-12`} />
              <button type="button" onClick={() => setShowConfirmPassword((current) => !current)} className={eyeButtonClass} aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d={eyePath(showConfirmPassword)} />
                  {!showConfirmPassword && <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />}
                </svg>
              </button>
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm leading-6 text-[#566270] sm:col-span-2">
            <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-[#cfd3d8] accent-black" />
            <span>I agree to Spilight’s terms and <Link to="/privacy" className="font-bold text-black underline-offset-2 transition hover:underline">privacy policy</Link>.</span>
          </label>

          {formState.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">{formState.error}</p>}
          {formState.success && <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 sm:col-span-2">{formState.success}</p>}

          <button type="submit" disabled={formState.loading} className="flex h-12 items-center justify-center rounded-full bg-black text-sm font-bold text-white transition hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-55 sm:col-span-2">
            {formState.loading ? 'Creating account…' : `Create ${accountType} account`}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#566270]">
          Already have an account? <Link to="/login" className="font-bold text-black underline-offset-2 transition hover:underline">Sign in</Link>
        </p>
      </motion.section>
    </main>
  );
};

export default SignUpPage;
