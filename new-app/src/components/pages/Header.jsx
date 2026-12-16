import { useState } from 'react';
import {
  Home,
  ChevronDown,
  Heart,
  Bell,
  Plus,
  UserCircle2,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/', active: true, hasDropdown: false },
  { label: 'Spare Parts', href: 'spare-parts', active: false, hasDropdown: true },
  { label: 'Vehicles', href: '/vehicles', active: false, hasDropdown: false },
  { label: 'Services', href: '#services', active: false, hasDropdown: false },
  { label: 'About', href: '/about', active: false, hasDropdown: false },
  { label: 'Contact', href: '/contact', active: false, hasDropdown: false },
];

export function BrandLogo() {
  return (
    <a href="/" className="flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9"
        aria-hidden="true"
      >
        <path
          d="M17.2 3.2L18.1 6.3C19.3 6.1 20.7 6.1 21.9 6.3L22.8 3.2L26.2 4.1L25.9 7.3C27 7.8 28.1 8.4 29 9.2L31.7 7.4L34.2 9.9L32.4 12.6C33.2 13.5 33.8 14.6 34.3 15.7L37.5 15.4L38.4 18.8L35.3 19.7C35.5 20.9 35.5 22.3 35.3 23.5L38.4 24.4L37.5 27.8L34.3 27.5C33.8 28.6 33.2 29.7 32.4 30.6L34.2 33.3L31.7 35.8L29 34C28.1 34.8 27 35.4 25.9 35.9L26.2 39.1L22.8 40L21.9 36.9C20.7 37.1 19.3 37.1 18.1 36.9L17.2 40L13.8 39.1L14.1 35.9C13 35.4 11.9 34.8 11 34L8.3 35.8L5.8 33.3L7.6 30.6C6.8 29.7 6.2 28.6 5.7 27.5L2.5 27.8L1.6 24.4L4.7 23.5C4.5 22.3 4.5 20.9 4.7 19.7L1.6 18.8L2.5 15.4L5.7 15.7C6.2 14.6 6.8 13.5 7.6 12.6L5.8 9.9L8.3 7.4L11 9.2C11.9 8.4 13 7.8 14.1 7.3L13.8 4.1L17.2 3.2Z"
          fill="#FFCC00"
        />
        <circle cx="20" cy="21.6" r="10.2" fill="#0B1B3A" />
        <circle cx="20" cy="21.6" r="7.5" stroke="#FFCC00" strokeWidth="1.6" />
        <circle cx="20" cy="21.6" r="2.6" fill="#FFCC00" />
        <path
          d="M20 14.1V19M20 24.2V29.1M12.5 21.6H17.4M22.6 21.6H27.5"
          stroke="#FFCC00"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <div className="text-base sm:text-[19px] font-bold tracking-tight">
          <span className="text-white">Kabadiwala</span>
          <span className="text-[#FFCC00]">.com</span>
        </div>
        <p className="text-[11px] text-slate-200 tracking-wide">
          Buy &bull; Sell &bull; Purchase &bull; Service
        </p>
      </div>
    </a>
  );
}

export default function Header({ user, onLogout, activePage = 'Home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="bg-[#0B1E42] text-white border-b border-white/10 sticky top-0 z-40 shadow-sm transition-shadow">
      <div className="w-full px-4 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-100">
          {NAV_ITEMS.map((item) => {
            const isHome = item.label === 'Home';
            const isCurrent = item.label === activePage;
            if (isHome && isCurrent) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 bg-[#FFCC00] text-[#0B1B3A] font-semibold px-4 py-1.5 rounded-full shadow-xs transition hover:bg-[#F2C000] hover:scale-[1.02]"
                >
                  <Home className="w-4 h-4 stroke-[2.2]" />
                  <span>{item.label}</span>
                </a>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-center gap-1.5 transition-colors whitespace-nowrap px-1.5 py-1.5 ${
                  isCurrent
                    ? 'text-[#FFCC00] font-bold border-b-2 border-[#FFCC00]'
                    : 'hover:text-[#FFCC00]'
                }`}
              >
                {isHome && <Home className="w-4 h-4 stroke-[2]" />}
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="w-4 h-4 text-slate-300" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/25 bg-white/10 text-[13px] font-medium text-white hover:bg-white/15 transition cursor-pointer"
          >
            <span>EN</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-200" />
          </button>

          <button
            type="button"
            aria-label="Wishlist"
            className="p-2 text-slate-100 hover:text-[#FFCC00] hover:scale-110 transition cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            aria-label="Notifications"
            className="p-2 text-slate-100 hover:text-[#FFCC00] hover:scale-110 transition cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            className="flex items-center gap-1 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-[13px] px-4 py-1.5 rounded-full transition hover:scale-[1.03] cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Sell</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => user && setUserMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 border border-white/30 hover:border-white/60 bg-white/10 text-white text-[13px] font-medium px-3.5 py-1.5 rounded-full transition cursor-pointer"
            >
              <UserCircle2 className="w-4 h-4 text-slate-100" />
              <span className="max-w-[120px] truncate">
                {user?.fullName || 'Log in'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-200" />
            </button>

            {user && userMenuOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-slate-800 rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                <div className="px-3 py-1.5 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {user.fullName}
                  </p>
                  <p className="text-[11px] text-slate-500 capitalize">
                    {user.role}
                  </p>
                </div>
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                  >
                    Log out
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 transition cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#08152E] px-4 py-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isCurrent = item.label === activePage;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium ${
                    isCurrent
                      ? 'bg-[#FFCC00] text-[#0B1B3A] font-semibold'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
                </a>
              );
            })}
          </div>
          <div className="pt-2 flex items-center gap-2 border-t border-white/10">
            <button
              type="button"
              className="flex-1 bg-[#FFCC00] text-[#0B1B3A] font-bold text-xs py-2 rounded-full cursor-pointer"
            >
              + Sell
            </button>
            {user && onLogout ? (
              <button
                type="button"
                onClick={onLogout}
                className="flex-1 border border-red-400/50 text-red-300 text-xs py-2 rounded-full cursor-pointer"
              >
                Log out
              </button>
            ) : (
              <button
                type="button"
                className="flex-1 border border-white/25 text-white text-xs py-2 rounded-full cursor-pointer"
              >
                Log in
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
