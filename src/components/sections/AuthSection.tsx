import { useMemo, useState, type FormEvent } from 'react';
import type { AuthMode } from '../../types/auth';
import {
  AlertCircleIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
  WrenchLogo,
} from '../Icons';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface AuthSectionProps {
  mode: AuthMode;
  supabaseEnabled: boolean;
  onModeChange: (mode: AuthMode) => void;
  onAuthenticate: (payload: {
    mode: AuthMode;
    name: string;
    email: string;
    password: string;
  }) => Promise<string | null>;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function getPasswordStrength(password: string): {
  level: 0 | 1 | 2 | 3;
  label: string;
} {
  if (!password) return { level: 0, label: '' };
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (password.length >= 8 && hasLetter && hasNumber && (hasSymbol || password.length >= 12)) {
    return { level: 3, label: 'Strong' };
  }
  if (password.length >= 8 && hasLetter && hasNumber) {
    return { level: 2, label: 'Good' };
  }
  return { level: 1, label: 'Weak' };
}

export function AuthSection({
  mode,
  supabaseEnabled,
  onModeChange,
  onAuthenticate,
}: AuthSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [forgotHint, setForgotHint] = useState(false);

  const isSignup = mode === 'signup';
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const switchMode = (nextMode: AuthMode) => {
    onModeChange(nextMode);
    setErrors({});
    setFormError('');
    setForgotHint(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedEmail = email.trim();

    if (isSignup && name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Email address is required.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (isSignup) {
      if (password.length < 8) {
        nextErrors.password = 'Password must be at least 8 characters.';
      } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
        nextErrors.password = 'Include at least one letter and one number.';
      }
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (isSignup) {
      if (!confirmPassword) {
        nextErrors.confirmPassword = 'Please confirm your password.';
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'Passwords do not match.';
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const errorMessage = await onAuthenticate({
      mode,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
    setSubmitting(false);

    if (errorMessage) {
      setFormError(errorMessage);
    }
  };

  const inputBase =
    'h-11 w-full rounded-xl border bg-gray-50 text-sm text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:outline-none focus:ring-4';

  const inputState = (hasError: boolean) =>
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-gray-200 focus:border-brand-500 focus:ring-brand-50';

  return (
    <section className="mx-auto flex max-w-md flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-xs">
            <WrenchLogo className="h-6 w-6" />
          </span>
          <h1 className="mt-4 text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            {isSignup
              ? 'Join Mendora to share and save trusted local repair spots.'
              : 'Log in to manage your Mendora recommendations.'}
          </p>
        </div>

        {/* Segmented Login / Sign up switch */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="mt-6 grid grid-cols-2 gap-1 rounded-2xl bg-gray-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            onClick={() => switchMode('login')}
            className={`h-9 rounded-xl text-xs font-semibold transition sm:text-sm ${
              !isSignup
                ? 'bg-white text-brand-700 shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            onClick={() => switchMode('signup')}
            className={`h-9 rounded-xl text-xs font-semibold transition sm:text-sm ${
              isSignup
                ? 'bg-white text-brand-700 shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              <AlertCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{formError}</span>
            </div>
          )}
          {isSignup && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Full name
              </label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError('name');
                  }}
                  placeholder="Priya Sharma"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'auth-name-error' : undefined}
                  className={`${inputBase} ${inputState(Boolean(errors.name))} pr-3.5 pl-10`}
                />
              </div>
              {errors.name && (
                <p
                  id="auth-name-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                >
                  <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-xs font-semibold text-gray-700"
            >
              Email address
            </label>
            <div className="relative">
              <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearError('email');
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'auth-email-error' : undefined}
                className={`${inputBase} ${inputState(Boolean(errors.email))} pr-3.5 pl-10`}
              />
            </div>
            {errors.email && (
              <p
                id="auth-email-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="auth-password"
                className="text-xs font-semibold text-gray-700"
              >
                Password
              </label>
              {!isSignup && (
                <button
                  type="button"
                  onClick={() => setForgotHint((prev) => !prev)}
                  className="text-xs font-medium text-brand-700 hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>

            <div className="relative">
              <LockIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  clearError('password');
                }}
                placeholder={
                  isSignup ? 'Min 8 chars with letter & number' : 'Enter your password'
                }
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'auth-password-error' : undefined
                }
                className={`${inputBase} ${inputState(Boolean(errors.password))} pr-11 pl-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>

            {errors.password && (
              <p
                id="auth-password-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
              >
                <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}

            {isSignup && strength.level > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="grid flex-1 grid-cols-3 gap-1">
                  {[1, 2, 3].map((step) => (
                    <span
                      key={step}
                      className={`h-1 rounded-full transition ${
                        step <= strength.level
                          ? strength.level === 1
                            ? 'bg-gray-400'
                            : strength.level === 2
                              ? 'bg-brand-500'
                              : 'bg-brand-700'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-gray-500">
                  {strength.label}
                </span>
              </div>
            )}

            {!isSignup && forgotHint && (
              <p className="mt-2 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-600 ring-1 ring-inset ring-gray-200">
                Demo mode: enter any valid email and a password of 6+ characters
                to sign in.
              </p>
            )}
          </div>

          {isSignup && (
            <div>
              <label
                htmlFor="auth-confirm-password"
                className="mb-1.5 block text-xs font-semibold text-gray-700"
              >
                Confirm password
              </label>
              <div className="relative">
                <LockIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="auth-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    clearError('confirmPassword');
                  }}
                  placeholder="Re-enter your password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? 'auth-confirm-password-error'
                      : undefined
                  }
                  className={`${inputBase} ${inputState(
                    Boolean(errors.confirmPassword)
                  )} pr-11 pl-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirm password'
                      : 'Show confirm password'
                  }
                  aria-pressed={showConfirmPassword}
                  className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p
                  id="auth-confirm-password-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
                >
                  <AlertCircleIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.confirmPassword}</span>
                </p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-brand-600 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? isSignup
                ? 'Creating account...'
                : 'Logging in...'
              : isSignup
                ? 'Create account'
                : 'Log in'}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-gray-400">
          {supabaseEnabled
            ? 'Connected to Supabase Auth & Database'
            : 'Running in local demo mode (set .env to connect Supabase)'}
        </p>

        <p className="mt-5 text-center text-xs text-gray-500">
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <button
            type="button"
            onClick={() => switchMode(isSignup ? 'login' : 'signup')}
            className="font-semibold text-brand-700 hover:underline"
          >
            {isSignup ? 'Log in' : 'Sign up'}
          </button>
        </p>
      </div>
    </section>
  );
}
