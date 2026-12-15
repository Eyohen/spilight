import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ERROR_MESSAGES = {
  access_denied: 'Sign-in was cancelled.',
  email_not_verified: 'Your provider account has no verified email address, so we could not sign you in.',
  account_suspended: 'This account is suspended. Please contact support.',
  provider_not_configured: 'This sign-in method is not available right now.',
  invalid_state: 'Your sign-in session expired. Please try again.',
};

const OAuthCallbackPage = () => {
  const [params] = useSearchParams();
  const { completeOAuthLogin } = useAuth();
  const navigate = useNavigate();
  const startedRef = useRef(false);
  const errorCode = params.get('error');
  const [error, setError] = useState(
    errorCode ? ERROR_MESSAGES[errorCode] || 'Sign-in failed. Please try again.' : ''
  );

  useEffect(() => {
    if (errorCode || startedRef.current) return;
    startedRef.current = true;

    completeOAuthLogin()
      .then(() => navigate('/dashboard', { replace: true }))
      .catch((err) => setError(err.message || 'Sign-in failed. Please try again.'));
  }, [errorCode, completeOAuthLogin, navigate]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-5 font-[Nunito] text-[#0e141b]">
      {error ? (
        <div className="w-full max-w-[420px] rounded-3xl border border-[#e0e0e0] bg-white p-8 text-center">
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
          <Link to="/login" className="mt-6 flex h-11 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
            Back to sign in
          </Link>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 text-sm text-[#566270]" role="status">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-black/15 border-t-black" />
          Signing you in…
        </div>
      )}
    </main>
  );
};

export default OAuthCallbackPage;
