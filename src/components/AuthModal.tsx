import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { loginLocalUser, registerLocalUser, type LocalUser } from '../audio/authStore';
import { useI18n } from '../i18n';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
  onAuthenticated: (user: LocalUser) => void;
}

export function AuthModal({ isOpen, initialMode, onClose, onAuthenticated }: AuthModalProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg(null);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (mode === 'register') {
        const res = await registerLocalUser({ name, email, password });
        if (!res.ok) {
          if (res.error === 'email_exists') setErrorMsg(t.auth.errors.emailExists);
          else if (res.error === 'crypto_unavailable') setErrorMsg(t.auth.errors.cryptoUnavailable);
          else setErrorMsg(t.auth.errors.invalidInput);
          return;
        }
        onAuthenticated(res.user);
        onClose();
      } else {
        const res = await loginLocalUser({ email, password });
        if (!res.ok) {
          if (res.error === 'crypto_unavailable') setErrorMsg(t.auth.errors.cryptoUnavailable);
          else setErrorMsg(t.auth.errors.invalidCredentials);
          return;
        }
        onAuthenticated(res.user);
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-[#373C45] bg-[#181A1D] p-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="auth-modal-title" className="text-lg font-semibold text-[#ECEAE4]">
              {mode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">
              {mode === 'login' ? t.auth.loginSubtitle : t.auth.registerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#272B31] text-[#B4B0A8] hover:text-[#ECEAE4] cursor-pointer"
            aria-label={t.auth.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label htmlFor="auth-name" className="mb-1 block text-xs font-medium text-[#B4B0A8]">
                {t.auth.nameLabel}
              </label>
              <input
                id="auth-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                autoComplete="name"
                className="w-full rounded-md border border-[#373C45] bg-[#121315] px-3 py-2.5 text-sm text-[#ECEAE4] placeholder-[#8E8B83] focus:border-[#D4943A] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-medium text-[#B4B0A8]">
              {t.auth.emailLabel}
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.auth.emailPlaceholder}
              autoComplete="email"
              className="w-full rounded-md border border-[#373C45] bg-[#121315] px-3 py-2.5 text-sm text-[#ECEAE4] placeholder-[#8E8B83] focus:border-[#D4943A] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1 block text-xs font-medium text-[#B4B0A8]">
              {t.auth.passwordLabel}
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.auth.passwordPlaceholder}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              className="w-full rounded-md border border-[#373C45] bg-[#121315] px-3 py-2.5 text-sm text-[#ECEAE4] placeholder-[#8E8B83] focus:border-[#D4943A] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-md border border-[#DC5454]/50 bg-[#DC5454]/12 px-3 py-2 text-xs text-[#ECEAE4]"
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[42px] rounded-md bg-[#D4943A] px-4 text-sm font-semibold text-[#121315] hover:bg-[#E0A14A] disabled:opacity-60 cursor-pointer"
          >
            {mode === 'login' ? t.auth.loginSubmit : t.auth.registerSubmit}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between border-t border-[#272B31] pt-3 text-xs text-[#B4B0A8]">
          <span>{mode === 'login' ? t.auth.noAccount : t.auth.haveAccount}</span>
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setErrorMsg(null);
            }}
            className="font-semibold text-[#D4943A] hover:underline cursor-pointer"
          >
            {mode === 'login' ? t.auth.switchToRegister : t.auth.switchToLogin}
          </button>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-[#8E8B83]">{t.auth.localNote}</p>
      </div>
    </div>
  );
}
