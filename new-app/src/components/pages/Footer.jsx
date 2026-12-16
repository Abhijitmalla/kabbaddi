import { useState } from 'react';
import { BrandLogo } from './Header';

const QUICK_LINKS = [
  'Home',
  'Spare Parts',
  'Vehicles',
  'Services',
  'About',
  'Contact',
];

const SERVICE_LINKS = [
  'Buy Parts',
  'Sell Parts',
  'Purchase Vehicle',
  'Vehicle Service',
  'Support',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#08152E] text-slate-300 border-t border-white/10">
      <div className="w-full px-4 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Brand & Social */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />

            <div className="flex items-center gap-2.5 pt-1">
              {/* Facebook */}
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="#whatsapp"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.53A9.94 9.94 0 1 0 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.96 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.73-.17 1.41z" />
                </svg>
              </a>

              {/* Telegram */}
              <a
                href="#telegram"
                aria-label="Telegram"
                className="w-8 h-8 rounded-full bg-[#229ED9] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13px] text-slate-200">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={
                      ['Home', 'Vehicles', 'About', 'Contact'].includes(link)
                        ? link === 'Home'
                          ? '/'
                          : `/${link.toLowerCase()}`
                        : `#${link.toLowerCase().replace(/\s+/g, '-')}`
                    }
                    className="hover:text-[#FFCC00] transition"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-white mb-3.5">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[13px] text-slate-200">
              {SERVICE_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="hover:text-[#FFCC00] transition"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe & App Store Badges */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-base font-semibold text-white">
              Subscribe for Updates
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="flex items-stretch bg-white rounded-lg overflow-hidden shadow-xs"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="flex-1 min-w-0 px-4 py-2.5 text-[13px] text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-[13px] px-5 py-2.5 shrink-0 transition cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400">
                Subscribed for Kabadiwala.com updates.
              </p>
            )}

            {/* App Store Badges */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#google-play"
                className="flex items-center gap-2 bg-[#040B1A] hover:bg-[#0D1A36] border border-white/20 rounded-lg px-3 py-1.5 transition"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path d="M3 2.5v19l10.5-9.5L3 2.5z" fill="#34A853" />
                  <path d="M13.5 12L3 2.5l13.2 7.2L13.5 12z" fill="#4285F4" />
                  <path d="M13.5 12l2.7 2.3L3 21.5 13.5 12z" fill="#EA4335" />
                  <path d="M20.5 11.1c.6.4.6 1.4 0 1.8l-4.3 2.4-2.7-2.3 2.7-2.3 4.3 2.4z" fill="#FBBC05" />
                </svg>
                <div className="leading-none">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-400">
                    Get it on
                  </span>
                  <span className="block text-xs font-semibold text-white">
                    Google Play
                  </span>
                </div>
              </a>

              <a
                href="#app-store"
                className="flex items-center gap-2 bg-[#040B1A] hover:bg-[#0D1A36] border border-white/20 rounded-lg px-3 py-1.5 transition"
              >
                <svg
                  className="w-4 h-4 text-white shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.82 1.14-1.97 1.01-3.12-.98.04-2.17.65-2.87 1.47-.63.72-1.18 1.89-1.03 3.01 1.1.08 2.21-.55 2.89-1.36z" />
                </svg>
                <div className="leading-none">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-400">
                    Download on the
                  </span>
                  <span className="block text-xs font-semibold text-white">
                    App Store
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#07132B]">
        <div className="w-full px-4 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-slate-300">
          <p>&copy; 2026 Kabadiwala.com. All Rights Reserved.</p>
          <div className="flex items-center gap-3 text-slate-300">
            <a href="#terms" className="hover:text-white transition">
              Terms &amp; Conditions
            </a>
            <span className="text-slate-600">|</span>
            <a href="#privacy" className="hover:text-white transition">
              Privacy Policy
            </a>
            <span className="text-slate-600">|</span>
            <a href="#help" className="hover:text-white transition">
              Help
            </a>
          </div>
          <p className="text-[#FFCC00] italic font-medium">
            Your Automotive Partner...
          </p>
        </div>
      </div>
    </footer>
  );
}
