import { useState } from 'react';
import axios from 'axios';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  LogIn,
  ShoppingCart,
  Store,
  HardHat,
  ShieldCheck,
  Handshake,
  Headphones,
  User,
  Phone,
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api/auth';

const ROLES = [
  { id: 'buyer', label: 'Buyer', icon: ShoppingCart },
  { id: 'seller', label: 'Seller', icon: Store },
  { id: 'serviceprovider', label: 'Service Provider', icon: HardHat },
];

const TRUST_BADGES = [
  {
    icon: ShieldCheck,
    title: 'Trusted Platform',
    subtitle: 'Safe & Secure',
  },
  {
    icon: Handshake,
    title: 'Easy Trading',
    subtitle: 'Buy & Sell Easily',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    subtitle: 'Always Here',
  },
];

const INPUT_CLASS =
  'w-full pl-11 pr-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 shadow-[0_1px_2px_rgba(15,23,42,0.03)] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/40 focus:border-[#0B224E] [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#ffffff] [&:-webkit-autofill]:[-webkit-text-fill-color:#0f172a] transition';

function BrandEmblem({ className = 'w-11 h-11 sm:w-12 sm:h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Gear */}
      <path
        d="M27.8 4.5L29.3 10.1C31.1 9.8 32.9 9.8 34.7 10.1L36.2 4.5L42.3 6.1L41.7 11.9C43.4 12.7 45 13.7 46.4 14.9L51.3 11.7L55.7 16.1L52.5 21C53.7 22.4 54.7 24 55.5 25.7L61.3 25.1L62.9 31.2L57.3 32.7C57.6 34.5 57.6 36.3 57.3 38.1L62.9 39.6L61.3 45.7L55.5 45.1C54.7 46.8 53.7 48.4 52.5 49.8L55.7 54.7L51.3 59.1L46.4 55.9C45 57.1 43.4 58.1 41.7 58.9L42.3 64.7L36.2 66.3L34.7 60.7C32.9 61 31.1 61 29.3 60.7L27.8 66.3L21.7 64.7L22.3 58.9C20.6 58.1 19 57.1 17.6 55.9L12.7 59.1L8.3 54.7L11.5 49.8C10.3 48.4 9.3 46.8 8.5 45.1L2.7 45.7L1.1 39.6L6.7 38.1C6.4 36.3 6.4 34.5 6.7 32.7L1.1 31.2L2.7 25.1L8.5 25.7C9.3 24 10.3 22.4 11.5 21L8.3 16.1L12.7 11.7L17.6 14.9C19 13.7 20.6 12.7 22.3 11.9L21.7 6.1L27.8 4.5Z"
        transform="translate(0 -3)"
        fill="#FFCC00"
      />
      {/* Dark Navy Inner Circle */}
      <circle cx="32" cy="32.4" r="18.2" fill="#061838" />
      {/* Truck / Cab Front Silhouette */}
      <rect x="22" y="20.5" width="20" height="17" rx="3.2" fill="#FFCC00" />
      <rect x="24.5" y="23" width="15" height="6.8" rx="1.4" fill="#061838" />
      <circle cx="25.5" cy="33.5" r="1.6" fill="#061838" />
      <circle cx="38.5" cy="33.5" r="1.6" fill="#061838" />
      <rect x="29" y="32.5" width="6" height="2.2" rx="1" fill="#061838" />
      {/* Side Mirrors */}
      <rect x="19" y="24" width="2.2" height="5.5" rx="1" fill="#FFCC00" />
      <rect x="42.8" y="24" width="2.2" height="5.5" rx="1" fill="#FFCC00" />
      {/* Front Wheels */}
      <rect x="23" y="37.5" width="4.2" height="5" rx="1.2" fill="#FFCC00" />
      <rect x="36.8" y="37.5" width="4.2" height="5" rx="1.2" fill="#FFCC00" />
    </svg>
  );
}

function RecycleWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M51.2 18.4L40.8 36.4L53.6 43.8L62.1 29.1L71.2 44.8L65.1 48.3L84.4 51.6L87.8 32.3L81.7 35.8L70.4 16.2C66.2 9.1 55.4 9.1 51.2 18.4Z" />
      <path d="M97.4 69.2L87 51.2L74.2 58.6L82.7 73.3H64.5V66.2L49.5 81.2L64.5 96.2V89.1H87.1C95.4 89.1 101.6 76.4 97.4 69.2Z" />
      <path d="M22.2 71.1L32.6 89.1H45.4V74.3H28.4L37.5 58.6L43.6 62.1L40.2 42.8L20.9 46.1L27 49.6L15.7 69.2C11.5 76.4 18 89.1 22.2 71.1Z" />
    </svg>
  );
}

function saveAuthSession(token, user, persist) {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('user');

  const storage = persist ? localStorage : sessionStorage;
  if (token) {
    storage.setItem('token', token);
  }
  if (user) {
    storage.setItem('user', JSON.stringify(user));
  }
}

export default function LoginPage({ onAuthSuccess }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [selectedRole, setSelectedRole] = useState('buyer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [authUser, setAuthUser] = useState(null);

  const switchMode = (mode) => {
    setAuthMode(mode);
    setError('');
    setStatusMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatusMessage('');

    const isSignup = authMode === 'signup';

    if (isSignup) {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.trim() && !mobile.trim()) {
        setError('Email or mobile number is required.');
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        return;
      }
    } else if (!identifier.trim() || !password) {
      setError('Please enter your email or mobile number and password.');
      return;
    }

    const endpoint = isSignup
      ? `${API_BASE_URL}/register`
      : `${API_BASE_URL}/login`;

    const payload = isSignup
      ? {
          fullName: fullName.trim(),
          email: email.trim() || null,
          mobile: mobile.trim() || null,
          password,
          role: selectedRole,
        }
      : {
          identifier: identifier.trim(),
          password,
          role: selectedRole,
          rememberMe,
        };

    setIsLoading(true);
    try {
      const { data } = await axios.post(endpoint, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      });

      if (!data?.success) {
        setError(data?.message || 'Authentication failed. Please try again.');
        return;
      }

      saveAuthSession(data.token, data.user, isSignup || rememberMe);
      setAuthUser(data.user || null);
      setStatusMessage(
        data.message ||
          (isSignup ? 'Registration successful.' : 'Login successful.')
      );
      onAuthSuccess?.(data);
    } catch (err) {
      if (err.response) {
        setError(
          err.response.data?.message ||
            'Authentication failed. Please try again.'
        );
      } else {
        setError(
          'Unable to connect to the server. Please make sure the backend is running on http://localhost:5000.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-[#061838] text-slate-900">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/login-bg.png')" }}
        aria-hidden="true"
      />

      {/* Atmospheric Navy Gradients */}
      <div
        className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#041434]/85 via-[#071D49]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,14,35,0.42)_100%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05163B]/95 via-[#071E4C]/70 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Top-left subtle recycling watermark */}
      <RecycleWatermark className="hidden md:block absolute top-10 left-[5%] lg:left-[7%] w-28 h-28 lg:w-32 lg:h-32 text-white/15 -rotate-12 pointer-events-none select-none" />

      {/* Top-right handwritten tagline */}
      <div
        className="hidden lg:block absolute top-12 right-[4%] xl:right-[6%] -rotate-6 text-center pointer-events-none select-none z-10"
        aria-hidden="true"
      >
        <p
          className="text-white text-2xl xl:text-[26px] leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          style={{
            fontFamily:
              "'Caveat', 'Segoe Script', 'Brush Script MT', cursive",
          }}
        >
          Together for
        </p>
        <p
          className="text-[#FFCC00] text-2xl xl:text-[28px] leading-tight font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          style={{
            fontFamily:
              "'Caveat', 'Segoe Script', 'Brush Script MT', cursive",
          }}
        >
          a Cleaner Tomorrow
        </p>
        <svg
          viewBox="0 0 210 16"
          fill="none"
          className="w-44 xl:w-52 h-3.5 mx-auto mt-0.5"
        >
          <path
            d="M4 11C58 3 136 2 206 12"
            stroke="#FFCC00"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </div>

      {/* Main Centered Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-6 pb-4 sm:px-6">
        {/* Top Brand Header */}
        <header className="flex items-center justify-center gap-4 sm:gap-6 mb-5 sm:mb-6">
          <div className="hidden sm:block h-[1.5px] w-20 md:w-32 bg-gradient-to-r from-transparent via-[#FFCC00]/60 to-[#FFCC00]/90" />

          <a
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <BrandEmblem className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-transform group-hover:scale-105" />
            <div className="leading-tight">
              <div className="text-2xl sm:text-[31px] font-extrabold tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
                <span className="text-white">Kabadiwala</span>
                <span className="text-[#FFCC00]">.com</span>
              </div>
              <p className="text-[11px] sm:text-[13px] text-slate-100/95 tracking-wide font-medium mt-0.5">
                Buy &bull; Sell &bull; Purchase &bull; Service
              </p>
            </div>
          </a>

          <div className="hidden sm:block h-[1.5px] w-20 md:w-32 bg-gradient-to-l from-transparent via-[#FFCC00]/60 to-[#FFCC00]/90" />
        </header>

        {/* Auth Card */}
        <section className="w-full max-w-[445px] bg-white rounded-[22px] shadow-[0_24px_60px_rgba(3,12,32,0.52)] border border-white/60 px-5 py-6 sm:px-8 sm:py-7">
          {/* Card Heading */}
          <div className="text-center">
            <h1 className="text-[26px] sm:text-[31px] font-extrabold tracking-tight leading-tight">
              {authMode === 'login' ? (
                <>
                  <span className="text-[#0B224E]">Welcome </span>
                  <span className="text-[#F5BD00]">Back!</span>
                </>
              ) : (
                <>
                  <span className="text-[#0B224E]">Create </span>
                  <span className="text-[#F5BD00]">Account!</span>
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              {authMode === 'login'
                ? 'Login to continue to Kabadiwala.com'
                : 'Register to continue to Kabadiwala.com'}
            </p>
          </div>

          {/* 3-Tab Role Selector Bar */}
          <div
            role="tablist"
            aria-label="Select account role"
            className="mt-5 grid grid-cols-3 rounded-xl border border-slate-200 bg-[#F4F6FA] overflow-hidden"
          >
            {ROLES.map((role, index) => {
              const isSelected = selectedRole === role.id;
              const IconComponent = role.icon;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative flex items-center justify-center gap-1 sm:gap-1.5 py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B224E] text-white'
                      : 'text-[#0B224E] hover:bg-slate-200/60'
                  } ${
                    !isSelected && index !== 0 ? 'border-l border-slate-200/80' : ''
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 stroke-[2]" />
                  <span>{role.label}</span>
                  {isSelected && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#FFCC00]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Status / Error Banner */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-xs px-3.5 py-2.5 rounded-xl">
              {error}
            </div>
          )}
          {statusMessage && (
            <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3.5 py-2.5 rounded-xl space-y-0.5">
              <p className="font-semibold">{statusMessage}</p>
              {authUser && (
                <p className="text-emerald-700">
                  {authUser.fullName} ({authUser.role})
                </p>
              )}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {authMode === 'signup' ? (
              <>
                <div>
                  <label htmlFor="fullName" className="sr-only">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User className="w-4 h-4 text-[#0B224E]" />
                    </div>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="sr-only">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="w-4 h-4 text-[#0B224E]" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mobile" className="sr-only">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Phone className="w-4 h-4 text-[#0B224E]" />
                    </div>
                    <input
                      id="mobile"
                      type="tel"
                      autoComplete="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label htmlFor="identifier" className="sr-only">
                  Email or Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="w-4 h-4 text-[#0B224E]" />
                  </div>
                  <input
                    id="identifier"
                    name="identifier"
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Email or Phone Number"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-[#0B224E]" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={
                    authMode === 'login' ? 'current-password' : 'new-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    authMode === 'signup'
                      ? 'Password (min 8 characters)'
                      : 'Password'
                  }
                  className={`${INPUT_CLASS} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#0B224E]/75 hover:text-[#0B224E] cursor-pointer"
                >
                  {showPassword ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {authMode === 'login' && (
              <div className="flex items-center justify-between pt-0.5">
                <label
                  htmlFor="remember-me"
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#0B224E] cursor-pointer select-none"
                >
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-[#0B224E] cursor-pointer"
                  />
                  <span>Remember Me</span>
                </label>

                <a
                  href="#forgot-password"
                  className="text-xs sm:text-[13px] font-semibold text-[#1D4ED8] hover:text-blue-800 hover:underline transition"
                >
                  Forgot Password?
                </a>
              </div>
            )}

            {/* Primary Login / Register Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-5 mt-1 bg-[#FFCC00] hover:bg-[#F2C000] active:scale-[0.99] text-[#0B224E] font-bold text-[15px] rounded-full shadow-[0_6px_18px_rgba(255,204,0,0.4)] flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-[#0B224E] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4 stroke-[2.4]" />
                  <span>{authMode === 'login' ? 'Login' : 'Register'}</span>
                </>
              )}
            </button>
          </form>

          {/* OR Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-[11px] font-bold tracking-wider">
              <span className="bg-white px-3 text-slate-400 uppercase">OR</span>
            </div>
          </div>

          {/* Secondary Outline Button */}
          <button
            type="button"
            onClick={() =>
              switchMode(authMode === 'login' ? 'signup' : 'login')
            }
            className="w-full py-2.5 px-5 rounded-full border border-[#0B224E]/55 bg-white hover:bg-slate-50 hover:border-[#0B224E] text-[#0B224E] font-bold text-[13px] sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>
              {authMode === 'login'
                ? 'New User? Register Here'
                : 'Already have an account? Login Here'}
            </span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </section>
      </main>

      {/* Bottom Trust Strip */}
      <footer className="relative z-10 w-full max-w-4xl mx-auto px-4 pb-4 pt-3 sm:pb-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-white/20 items-center">
          {TRUST_BADGES.map((badge) => {
            const BadgeIcon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center justify-center gap-3 sm:px-6"
              >
                <BadgeIcon
                  className="w-7 h-7 text-[#FFCC00] shrink-0 stroke-[1.9]"
                  aria-hidden="true"
                />
                <div className="text-left leading-tight">
                  <p className="text-white text-xs sm:text-sm font-bold">
                    {badge.title}
                  </p>
                  <p className="text-slate-200/80 text-[11px] sm:text-xs font-medium">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
