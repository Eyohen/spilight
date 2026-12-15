import { API_BASE_URL } from '../lib/api';

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 01-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z" />
    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0012 24z" />
    <path fill="#FBBC05" d="M5.4 14.3a7.2 7.2 0 010-4.6V6.6H1.4a12 12 0 000 10.8l4-3.1z" />
    <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 001.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .5z" />
  </svg>
);

const providers = [
  { id: 'google', label: 'Google', Icon: GoogleIcon },
  { id: 'github', label: 'GitHub', Icon: GitHubIcon },
];

const SocialAuthButtons = ({ accountType, mode = 'signin' }) => {
  const verb = mode === 'signup' ? 'Sign up' : 'Continue';

  return (
    <div className="grid grid-cols-2 gap-3">
      {providers.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={`${API_BASE_URL}/auth/${id}?accountType=${accountType}`}
          className="flex h-11 items-center justify-center gap-2.5 rounded-full border border-[#cfd3d8] bg-white text-sm font-bold text-[#0e141b] transition hover:border-black"
        >
          <Icon />
          <span>{verb} with {label}</span>
        </a>
      ))}
    </div>
  );
};

export const OrDivider = ({ children = 'or' }) => (
  <div className="my-6 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9aa3ad]">
    <span className="h-px flex-1 bg-[#e0e0e0]" />
    {children}
    <span className="h-px flex-1 bg-[#e0e0e0]" />
  </div>
);

export default SocialAuthButtons;
