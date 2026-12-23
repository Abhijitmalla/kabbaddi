import { useState } from 'react';
import axios from 'axios';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  UserCog,
} from 'lucide-react';

const ADMIN_API_URL = 'http://localhost:5000/api/auth/admin/login';

const ADMIN_ROLES = [
  { id: 'superadmin', label: 'Super Admin', icon: ShieldCheck },
  { id: 'staff', label: 'Staff Admin', icon: UserCog },
];

const SECURITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Encrypted Access',
    subtitle: 'Protected Admin Session',
  },
  {
    icon: KeyRound,
    title: 'Role-Based Control',
    subtitle: 'Super Admin & Staff Tiers',
  },
  {
    icon: Activity,
    title: 'Audit Monitored',
    subtitle: 'Live Activity Tracking',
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
      <path
        d="M27.8 4.5L29.3 10.1C31.1 9.8 32.9 9.8 34.7 10.1L36.2 4.5L42.3 6.1L41.7 11.9C43.4 12.7 45 13.7 46.4 14.9L51.3 11.7L55.7 16.1L52.5 21C53.7 22.4 54.7 24 55.5 25.7L61.3 25.1L62.9 31.2L57.3 32.7C57.6 34.5 57.6 36.3 57.3 38.1L62.9 39.6L61.3 45.7L55.5 45.1C54.7 46.8 53.7 48.4 52.5 49.8L55.7 54.7L51.3 59.1L46.4 55.9C45 57.1 43.4 58.1 41.7 58.9L42.3 64.7L36.2 66.3L34.7 60.7C32.9 61 31.1 61 29.3 60.7L27.8 66.3L21.7 64.7L22.3 58.9C20.6 58.1 19 57.1 17.6 55.9L12.7 59.1L8.3 54.7L11.5 49.8C10.3 48.4 9.3 46.8 8.5 45.1L2.7 45.7L1.1 39.6L6.7 38.1C6.4 36.3 6.4 34.5 6.7 32.7L1.1 31.2L2.7 25.1L8.5 25.7C9.3 24 10.3 22.4 11.5 21L8.3 16.1L12.7 11.7L17.6 14.9C19 13.7 20.6 12.7 22.3 11.9L21.7 6.1L27.8 4.5Z"
        transform="translate(0 -3)"
        fill="#FFCC00"
      />
      <circle cx="32" cy="32.4" r="18.2" fill="#061838" />
      <rect x="22" y="20.5" width="20" height="17" rx="3.2" fill="#FFCC00" />
      <rect x="24.5" y="23" width="15" height="6.8" rx="1.4" fill="#061838" />
      <circle cx="25.5" cy="33.5" r="1.6" fill="#061838" />
      <circle cx="38.5" cy="33.5" r="1.6" fill="#061838" />
      <rect x="29" y="32.5" width="6" height="2.2" rx="1" fill="#061838" />
      <rect x="19" y="24" width="2.2" height="5.5" rx="1" fill="#FFCC00" />
      <rect x="42.8" y="24" width="2.2" height="5.5" rx="1" fill="#FFCC00" />
      <rect x="23" y="37.5" width="4.2" height="5" rx="1.2" fill="#FFCC00" />
      <rect x="36.8" y="37.5" width="4.2" height="5" rx="1.2" fill="#FFCC00" />
    </svg>
  );
}

function saveAdminSession(token, adminUser, persist) {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
  sessionStorage.removeItem('adminToken');
  sessionStorage.removeItem('adminUser');

  const storage = persist ? localStorage : sessionStorage;
  if (token) {
    storage.setItem('adminToken', token);
  }
  if (adminUser) {
    storage.setItem('adminUser', JSON.stringify(adminUser));
  }
}

export default function AdminLogin({ onAuthSuccess }) {
  const [adminRole, setAdminRole] = useState('superadmin');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const [showDemoAction, setShowDemoAction] = useState(false);

  const completeLogin = (data) => {
    saveAdminSession(data.token, data.user, rememberMe);
    if (onAuthSuccess) {
      onAuthSuccess(data);
    } else {
      window.location.href = '/admin-pannel';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    setShowDemoAction(false);

    if (!identifier.trim()) {
      setError('Please enter your admin email or username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await axios.post(
        ADMIN_API_URL,
        {
          identifier: identifier.trim(),
          password,
          role: adminRole,
          rememberMe,
        },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        }
      );

      if (!data?.success) {
        setError(data?.message || 'Invalid administrator credentials.');
        return;
      }

      completeLogin(data);
    } catch (err) {
      if (err.response && err.response.status !== 404) {
        setError(
          err.response.data?.message ||
            'Invalid administrator credentials. Please try again.'
        );
      } else {
        setError(
          'Admin authentication endpoint is unavailable on http://localhost:5000.'
        );
        setShowDemoAction(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    completeLogin({
      success: true,
      token: 'demo-admin-session',
      user: {
        fullName: 'Administrator',
        email: identifier.trim() || 'admin@kabadiwala.com',
        role: adminRole,
      },
    });
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-[#061838] text-slate-900">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/login-bg.png')" }}
        aria-hidden="true"
      />

      {/* Navy Gradients */}
      <div
        className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#041434]/90 via-[#071D49]/55 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(4,14,35,0.52)_100%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05163B]/95 via-[#071E4C]/75 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Top-right Admin Tag */}
      <div
        className="hidden lg:flex items-center gap-2 absolute top-7 right-8 z-10 px-3.5 py-1.5 rounded-full bg-[#07183B]/80 border border-[#FFCC00]/40 text-xs font-bold text-[#FFCC00] shadow-md backdrop-blur-xs"
        aria-hidden="true"
      >
        <ShieldCheck className="w-4 h-4" />
        <span>ADMIN COMMAND CENTER</span>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-6 pb-4 sm:px-6">
        {/* Top Brand Header */}
        <header className="flex flex-col items-center mb-5 sm:mb-6">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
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
          </div>

          <span className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFCC00]/15 border border-[#FFCC00]/45 text-[11px] font-bold uppercase tracking-wider text-[#FFCC00]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Portal
          </span>
        </header>

        {/* Admin Sign In Card */}
        <section className="w-full max-w-[445px] bg-white rounded-[22px] shadow-[0_24px_60px_rgba(3,12,32,0.55)] border border-white/60 px-5 py-6 sm:px-8 sm:py-7">
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#0B224E] text-[#FFCC00] flex items-center justify-center mx-auto mb-3 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight leading-tight">
              <span className="text-[#0B224E]">Admin </span>
              <span className="text-[#F5BD00]">Sign In</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Authorized access to Kabadiwala.com Admin Panel
            </p>
          </div>

          {/* Admin Role Toggle */}
          <div
            role="tablist"
            aria-label="Select administrator role"
            className="mt-5 grid grid-cols-2 rounded-xl border border-slate-200 bg-[#F4F6FA] overflow-hidden"
          >
            {ADMIN_ROLES.map((role, index) => {
              const isSelected = adminRole === role.id;
              const IconComponent = role.icon;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setAdminRole(role.id)}
                  className={`relative flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B224E] text-white'
                      : 'text-[#0B224E] hover:bg-slate-200/60'
                  } ${
                    !isSelected && index !== 0 ? 'border-l border-slate-200/80' : ''
                  }`}
                >
                  <IconComponent className="w-4 h-4 shrink-0 stroke-[2]" />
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

          {/* Error / Info Alerts */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5 rounded-xl space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                <span>{error}</span>
              </div>
              {showDemoAction && (
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="w-full py-1.5 px-3 rounded-lg bg-[#0B224E] hover:bg-[#13326D] text-[#FFCC00] font-bold text-xs transition cursor-pointer"
                >
                  Continue to Admin Dashboard (Preview Mode)
                </button>
              )}
            </div>
          )}

          {infoMessage && (
            <div className="mt-4 bg-blue-50 border border-blue-200 text-blue-800 text-xs px-3.5 py-2.5 rounded-xl">
              {infoMessage}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div>
              <label htmlFor="admin-identifier" className="sr-only">
                Admin Email or Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="w-4 h-4 text-[#0B224E]" />
                </div>
                <input
                  id="admin-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Admin Email or Username"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="sr-only">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="w-4 h-4 text-[#0B224E]" />
                </div>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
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

            <div className="flex items-center justify-between pt-0.5">
              <label
                htmlFor="admin-remember-me"
                className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#0B224E] cursor-pointer select-none"
              >
                <input
                  id="admin-remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-[#0B224E] cursor-pointer"
                />
                <span>Keep me signed in</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setError('');
                  setInfoMessage(
                    'Contact your Super Admin or IT Operations desk to reset administrator credentials.'
                  );
                }}
                className="text-xs sm:text-[13px] font-semibold text-[#1D4ED8] hover:text-blue-800 hover:underline transition cursor-pointer"
              >
                Reset Access?
              </button>
            </div>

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
                  <span>Sign In to Admin Panel</span>
                </>
              )}
            </button>
          </form>

          {/* Back to Storefront */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#0B224E] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </a>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="font-bold text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Demo Preview &rarr;
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Security Strip */}
      <footer className="relative z-10 w-full max-w-4xl mx-auto px-4 pb-4 pt-3 sm:pb-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-white/20 items-center">
          {SECURITY_PILLARS.map((pillar) => {
            const PillarIcon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-center justify-center gap-3 sm:px-6"
              >
                <PillarIcon
                  className="w-7 h-7 text-[#FFCC00] shrink-0 stroke-[1.9]"
                  aria-hidden="true"
                />
                <div className="text-left leading-tight">
                  <p className="text-white text-xs sm:text-sm font-bold">
                    {pillar.title}
                  </p>
                  <p className="text-slate-200/80 text-[11px] sm:text-xs font-medium">
                    {pillar.subtitle}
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
