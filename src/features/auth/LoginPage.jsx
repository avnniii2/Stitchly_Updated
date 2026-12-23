import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../store/useAuth';
import { useUI } from '../../store/useUI';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { NeedleIcon } from '../../components/Doodles';
import {
  ArrowRight,
  Lock,
  Mail,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export const LoginPage = () => {
  const {
    startLogin,
    confirmOtp,
    quickLogin,
    isLoading,
    authError,
    clearError,
    pendingLogin,
    cancelPendingLogin,
  } = useAuth();
  const { addToast } = useUI();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('priya@example.com');
  const [password, setPassword] = useState('customer123');
  const [fieldErrors, setFieldErrors] = useState({});

  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const otpInputRefs = useRef([]);

  const fromPath = location.state?.from?.pathname;

  const getRedirectPath = (role) => {
    if (fromPath) return fromPath;
    if (role === 'admin') return '/admin';
    if (role === 'tailor') return '/tailor';
    return '/app';
  };

  useEffect(() => {
    let interval = null;
    if (pendingLogin && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [pendingLogin, resendTimer]);

  useEffect(() => {
    if (pendingLogin && otpInputRefs.current[0]) {
      setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
    }
  }, [pendingLogin]);

  const validateCredentials = () => {
    const errors = {};
    if (!identifier.trim()) errors.identifier = 'Enter your email or phone number';
    if (!password || password.length < 4) errors.password = 'Enter your password (at least 4 characters)';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    clearError();
    if (!validateCredentials()) return;

    try {
      await startLogin({ identifier, password });
      setResendTimer(30);
      setOtpValues(['', '', '', '', '', '']);
      addToast({ title: 'Code sent', message: 'Use demo code 123456 to continue.', type: 'info' });
    } catch {
      // handled in store
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otpValues];
    next[index] = value.slice(-1);
    setOtpValues(next);
    if (value && index < 5) otpInputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = [...otpValues];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtpValues(next);
    otpInputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const code = otpValues.join('');
    if (code.length < 6) {
      setFieldErrors({ otp: 'Please enter all 6 digits' });
      return;
    }
    try {
      const user = await confirmOtp(code);
      addToast({ title: `Welcome back, ${user.name.split(' ')[0]}!`, type: 'success' });
      navigate(getRedirectPath(user.role), { replace: true });
    } catch {
      // handled in store
    }
  };

  const handleQuickLogin = async (role) => {
    try {
      const user = await quickLogin(role);
      addToast({ title: `Signed in as ${user.name}`, type: 'success' });
      navigate(getRedirectPath(user.role), { replace: true });
    } catch (err) {
      addToast({ title: 'Login error', message: err.message, type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blush/70 flex items-center justify-center">
              <NeedleIcon className="w-5 h-5 -rotate-12" color="#D9718A" />
            </div>
            <span className="font-fraunces text-2xl font-semibold text-plum">Stitchly</span>
          </Link>
          <h1 className="font-fraunces text-2xl text-plum pt-2">Log in</h1>
          <p className="text-sm text-plum-soft">
            Sign in with your account or try a quick demo.
          </p>
        </div>

        {/* Simple Demo Buttons */}
        <Card className="p-4 space-y-3">
          <p className="text-xs font-medium text-plum-soft text-center">Quick demo login</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('customer')}
              disabled={isLoading}
              className="py-2 rounded-lg bg-blush/50 hover:bg-blush text-plum text-sm font-medium transition-colors"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('tailor')}
              disabled={isLoading}
              className="py-2 rounded-lg bg-mint/60 hover:bg-mint text-emerald-950 text-sm font-medium transition-colors"
            >
              Tailor
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin')}
              disabled={isLoading}
              className="py-2 rounded-lg bg-sky/60 hover:bg-sky text-blue-950 text-sm font-medium transition-colors"
            >
              Admin
            </button>
          </div>
        </Card>

        {/* Main Form */}
        <Card className="p-6 sm:p-8">
          {!pendingLogin ? (
            <form onSubmit={handleCredentialsSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-plum mb-1.5">
                  Email or phone
                </label>
                <div className="relative thread-input rounded-xl border border-plum/20 bg-white overflow-hidden">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-plum-soft" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm text-plum focus:outline-none"
                  />
                </div>
                {fieldErrors.identifier && (
                  <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {fieldErrors.identifier}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-plum mb-1.5">
                  Password
                </label>
                <div className="relative thread-input rounded-xl border border-plum/20 bg-white overflow-hidden">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-plum-soft" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 text-sm text-plum focus:outline-none"
                  />
                </div>
                {fieldErrors.password && (
                  <p className="text-xs text-rose-deep mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-blush text-sm text-rose-deep flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isLoading}
                icon={ArrowRight}
                iconPosition="right"
                className="w-full"
              >
                Continue
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-5">
              <div className="text-center space-y-1">
                <KeyRound className="w-6 h-6 text-rose-deep mx-auto mb-2" />
                <h2 className="font-fraunces text-xl text-plum">Enter 6-digit code</h2>
                <p className="text-sm text-plum-soft">
                  Demo code: <strong className="text-plum">123456</strong>
                </p>
              </div>

              <div className="flex justify-between gap-2" onPaste={handleOtpPaste}>
                {otpValues.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpInputRefs.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    aria-label={`Digit ${idx + 1}`}
                    className="w-11 h-12 text-center text-lg font-semibold rounded-xl bg-white border border-plum/20 text-plum focus:outline-none focus:ring-2 focus:ring-rose-deep/40"
                  />
                ))}
              </div>

              {fieldErrors.otp && (
                <p className="text-xs text-rose-deep text-center">{fieldErrors.otp}</p>
              )}

              {authError && (
                <p className="text-sm text-rose-deep text-center">{authError}</p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={isLoading}
                icon={ShieldCheck}
                className="w-full"
              >
                Verify & log in
              </Button>

              <div className="flex items-center justify-between text-xs text-plum-soft">
                <button type="button" onClick={cancelPendingLogin} className="underline hover:text-plum">
                  Go back
                </button>
                {resendTimer > 0 ? (
                  <span>Resend in {resendTimer}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setResendTimer(30);
                      addToast({ title: 'Code resent', message: 'Use 123456', type: 'info' });
                    }}
                    className="text-rose-deep font-medium hover:underline flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Resend
                  </button>
                )}
              </div>
            </form>
          )}
        </Card>

        <p className="text-center text-sm text-plum-soft">
          New here?{' '}
          <Link to="/signup" className="font-medium text-rose-deep hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};
