import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Car,
  Handshake,
  Headphones,
  MapPin,
  Settings,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

function RevealOnScroll({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        } ${className}`}
    >
      {children}
    </div>
  );
}

const FEATURES = [
  {
    icon: ShieldCheck,
    title: '100% Genuine\nParts',
    bg: 'bg-[#F0F5FC]',
  },
  {
    icon: Handshake,
    title: 'Safe & Secure\nTransactions',
    bg: 'bg-[#F0F5FC]',
  },
  {
    icon: Truck,
    title: 'Fast & Easy\nBuying',
    bg: 'bg-[#F0F5FC]',
  },
  {
    icon: Headphones,
    title: 'Expert Support\n24/7',
    bg: 'bg-[#F0F5FC]',
  },
];

const STATS = [
  {
    icon: Car,
    value: '10K+',
    label: 'Happy Customers',
    accent: 'text-[#0B2B6B]',
  },
  {
    icon: Settings,
    value: '50K+',
    label: 'Spare Parts Listed',
    accent: 'text-[#0B2B6B]',
  },
  {
    icon: Handshake,
    value: '20K+',
    label: 'Successful Transactions',
    accent: 'text-[#D99B00]',
  },
  {
    icon: MapPin,
    value: 'Across India',
    label: 'Our Reach',
    accent: 'text-[#0B2B6B]',
  },
];

const TEAM = [
  {
    name: 'Kartik Behera',
    role: 'Founder & CEO',
    skin: '#E0AC8B',
    hair: '#1E1B18',
    beard: 'full',
    hairStyle: 'swept',
    glasses: false,
    female: false,
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Head',
    skin: '#E8B89A',
    hair: '#1F1A17',
    beard: 'none',
    hairStyle: 'long',
    glasses: false,
    female: true,
  },
  {
    name: 'Amit Kumar',
    role: 'Tech Lead',
    skin: '#DCA584',
    hair: '#171717',
    beard: 'full',
    hairStyle: 'swept',
    glasses: true,
    female: false,
  },
  {
    name: 'Rahul Das',
    role: 'Customer Support',
    skin: '#D79D78',
    hair: '#29221E',
    beard: 'stubble',
    hairStyle: 'crop',
    glasses: false,
    female: false,
  },
];

function TeamAvatar({ member }) {
  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${member.name.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF4FA" />
          <stop offset="100%" stopColor="#DCE6F2" />
        </linearGradient>
      </defs>
      <rect width="220" height="210" fill={`url(#bg-${member.name.replace(/\s+/g, '')})`} />

      {/* Back Hair for female */}
      {member.female && (
        <path
          d="M72 68c0-25 18-40 38-40s38 15 38 40v68c0 12-10 20-20 20H92c-10 0-20-8-20-20V68z"
          fill={member.hair}
        />
      )}

      {/* Shoulders & Branded Navy Polo */}
      <path
        d="M42 210c4-38 28-56 68-56s64 18 68 56H42z"
        fill="#0F2D66"
      />
      {/* Polo Collar */}
      <path d="M89 152l21 20 21-20-9-6H98l-9 6z" fill="#091D45" />
      <path d="M98 152l12 22 12-22" fill="none" stroke="#1E488F" strokeWidth="2" />

      {/* Gold Gear Brand Badge on Left Chest */}
      <circle cx="144" cy="184" r="9.5" fill="#FFCC00" />
      <circle cx="144" cy="184" r="5" fill="#0B1E42" />
      <circle cx="144" cy="184" r="2" fill="#FFCC00" />

      {/* Neck */}
      <rect x="97" y="122" width="26" height="34" rx="10" fill={member.skin} />
      <path d="M97 132c8 6 18 6 26 0v-8H97v8z" fill="rgba(0,0,0,0.08)" />

      {/* Ears */}
      <ellipse cx="77" cy="96" rx="5.5" ry="9" fill={member.skin} />
      <ellipse cx="143" cy="96" rx="5.5" ry="9" fill={member.skin} />

      {/* Head */}
      <path
        d="M80 86c0-20 13-34 30-34s30 14 30 34v16c0 19-13 33-30 33s-30-14-30-33V86z"
        fill={member.skin}
      />

      {/* Beard */}
      {member.beard === 'full' && (
        <path
          d="M81 102c1 19 13 33 29 33s28-14 29-33c-3 8-9 13-16 14-8 1-18 1-26 0-7-1-13-6-16-14z"
          fill={member.hair}
          opacity="0.88"
        />
      )}
      {member.beard === 'stubble' && (
        <path
          d="M84 106c2 15 12 27 26 27s24-12 26-27c-4 9-12 15-26 15s-22-6-26-15z"
          fill={member.hair}
          opacity="0.35"
        />
      )}

      {/* Eyes & Brows */}
      <path d="M89 86c4-3 10-3 13 0" stroke={member.hair} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M118 86c3-3 9-3 13 0" stroke={member.hair} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="96" cy="94" r="2.8" fill="#1E1B18" />
      <circle cx="124" cy="94" r="2.8" fill="#1E1B18" />

      {/* Glasses */}
      {member.glasses && (
        <g stroke="#1E293B" strokeWidth="2.2" fill="none">
          <rect x="87" y="88" width="18" height="12" rx="3" />
          <rect x="115" y="88" width="18" height="12" rx="3" />
          <line x1="105" y1="93" x2="115" y2="93" />
        </g>
      )}

      {/* Friendly Smile */}
      <path
        d="M99 113c6 6 16 6 22 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M99 113c6 5 16 5 22 0"
        fill="none"
        stroke="#7C3F2C"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Top Hair */}
      {member.female ? (
        <path
          d="M77 88c0-25 14-42 33-42s33 17 33 42c-5-14-16-23-33-23S82 74 77 88z"
          fill={member.hair}
        />
      ) : member.hairStyle === 'crop' ? (
        <path
          d="M79 84c-1-20 12-35 31-35 19 0 32 15 31 35-4-11-14-17-31-17s-27 6-31 17z"
          fill={member.hair}
        />
      ) : (
        <path
          d="M78 86c-2-23 13-40 32-40 20 0 34 15 32 40-3-12-10-18-22-21-12-2-27-1-42 21z"
          fill={member.hair}
        />
      )}
    </svg>
  );
}

export default function About({ user, onLogout }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3F6FB] text-slate-900">
      <Header user={user} onLogout={onLogout} activePage="About" />

      <main className="flex-1 w-full">
        {/* 1. Diagonal Hero Banner */}
        <section className="relative w-full bg-[#071D48] text-white overflow-hidden">
          {/* Desktop / Tablet Right Vehicle Image */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-[62%] pointer-events-none">
            <img
              src="/hero-banner-v3.png"
              alt="Car and SUV genuine spare parts"
              className="w-full h-full object-cover object-right animate-hero-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071D48] via-[#071D48]/35 to-transparent" />
          </div>

          {/* Gold Diagonal Accent Stripe (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 left-0 w-[53%] bg-[#FFCC00]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 82% 100%, 0 100%)' }}
          />

          {/* Navy Diagonal Foreground Panel */}
          <div
            className="relative z-10 w-full md:w-[51.5%] bg-gradient-to-br from-[#06183D] via-[#0A2558] to-[#0D347A] px-5 sm:px-8 lg:px-14 py-9 sm:py-12 lg:py-14 md:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]"
          >
            <div className="max-w-xl animate-fade-slide-up">
              <span className="inline-block bg-[#FFCC00] text-[#0B1B3A] font-extrabold text-xs px-4 py-1 rounded-full tracking-wide shadow-xs mb-3.5">
                About Us
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.06] tracking-tight">
                About <span className="text-[#FFCC00]">Kabadiwala</span>
              </h1>
              <p className="mt-2.5 text-base sm:text-lg lg:text-[21px] font-bold text-white leading-snug">
                Your Trusted Platform for Genuine Car &amp; SUV Spare Parts
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                We are committed to providing high-quality spare parts, easy
                buying and selling, and complete support for all vehicle owners
                across India.
              </p>
              <a
                href="#who-we-are"
                className="mt-5 inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md shadow-amber-500/20 transition hover:scale-[1.03]"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </div>

          {/* Mobile Vehicle Preview */}
          <div className="md:hidden relative w-full h-52 bg-[#051536] border-t border-white/10 overflow-hidden">
            <img
              src="/hero-banner.png"
              alt="Car and SUV spare parts showcase"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#071D48]/80 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* Page Sections Container */}
        <div className="w-full px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8 sm:space-y-10">
          {/* 2. Who We Are Section */}
          <RevealOnScroll>
            <section
              id="who-we-are"
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Mechanic Image + Curved Gold Accent + Trusted Platform Seal */}
                <div className="lg:col-span-5 relative pb-5 pl-2 sm:pl-4 pt-2">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 w-44 h-44 bg-[#FFCC00] rounded-tl-[28px] rounded-br-[80px] -z-0"
                  />
                  <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-slate-900 aspect-[16/10]">
                    <img
                      src="/service-mechanic.jpg"
                      alt="Certified mechanic inspecting engine"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Overlapping Trusted Platform Emblem */}
                  <div className="absolute -bottom-1 left-4 sm:left-6 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-[#0A2558] to-[#06183A] border-[5px] border-[#FFCC00] shadow-xl flex flex-col items-center justify-center text-center text-white p-2">
                    <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-white mb-0.5 stroke-[2.2]" />
                    <span className="text-[10px] sm:text-[11px] font-bold leading-tight">
                      Trusted
                      <br />
                      Platform
                    </span>
                  </div>
                </div>

                {/* Right Text + 4 Compact Cards */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-[#0F49BD] tracking-wide">
                    <span className="w-6 h-[2.5px] bg-[#FFCC00] rounded-full" />
                    <span>Who We Are</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3A] leading-tight">
                    A Trusted Marketplace for Auto Spare Parts
                  </h2>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    Kabadiwala.com is a leading online platform where you can buy,
                    sell and purchase genuine car and SUV spare parts with
                    confidence. Our mission is to make spare parts buying and
                    selling simple, transparent and reliable for everyone.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {FEATURES.map((feat) => {
                      const Icon = feat.icon;
                      return (
                        <div
                          key={feat.title}
                          className={`${feat.bg} border border-slate-200/70 rounded-2xl p-3.5 text-center flex flex-col items-center justify-center gap-2 hover:border-[#0F49BD]/40 hover:bg-white hover:shadow-sm transition`}
                        >
                          <div className="w-9 h-9 rounded-xl bg-white shadow-2xs flex items-center justify-center text-[#0B2B6B]">
                            <Icon className="w-5 h-5 stroke-[2.1]" />
                          </div>
                          <span className="text-xs font-bold text-slate-800 whitespace-pre-line leading-snug">
                            {feat.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </RevealOnScroll>

          {/* 3. KPI Metrics Strip */}
          <RevealOnScroll delay={60}>
            <section className="bg-gradient-to-r from-[#ECF2FA] via-[#F4F8FE] to-[#EAF1FB] border border-[#DBE6F5] rounded-2xl shadow-xs px-4 py-5 sm:px-8 sm:py-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 lg:divide-x divide-slate-300/70">
                {STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3.5 px-1 sm:px-4 min-w-0"
                    >
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white shadow-xs border border-slate-200/70 flex items-center justify-center shrink-0">
                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.accent} stroke-[2]`} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-base sm:text-2xl font-extrabold text-[#0B1B3A] leading-tight">
                          {stat.value}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-600 font-medium mt-0.5 leading-snug">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </RevealOnScroll>

          {/* 4. Meet Our Team */}
          <RevealOnScroll delay={100}>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center py-2">
              <div className="lg:col-span-3 space-y-3">
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold text-[#0F49BD] tracking-wide">
                  <span className="w-6 h-[2.5px] bg-[#FFCC00] rounded-full" />
                  <span>Our Team</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3A] leading-tight">
                  Meet Our <span className="text-[#0F49BD]">Team</span>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
                  A dedicated team working to serve you better
                </p>
                <div className="pt-1">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm transition hover:scale-[1.03]"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.4]" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {TEAM.map((member) => (
                  <div
                    key={member.name}
                    className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden hover:-translate-y-1 hover:shadow-md hover:border-[#0F49BD]/30 transition duration-300"
                  >
                    <div className="aspect-[1/0.92] bg-[#EAF0F7] overflow-hidden">
                      <TeamAvatar member={member} />
                    </div>
                    <div className="px-3 py-3 text-center">
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B1B3A] truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </RevealOnScroll>

          {/* 5. Let's Grow Together CTA Banner */}
          <RevealOnScroll delay={120}>
            <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#071C42] via-[#0B2D6A] to-[#081D45] text-white shadow-md px-6 py-7 sm:px-10 sm:py-8">
              {/* Left subtle car image */}
              <img
                src="/cat-cars.jpg"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute left-0 top-0 h-full w-64 object-cover opacity-15 pointer-events-none [mask-image:linear-gradient(90deg,black,transparent)]"
              />

              {/* Right angled parts showcase */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute right-0 top-0 h-full w-56 lg:w-64 pointer-events-none"
              >
                <div
                  className="absolute inset-y-0 left-0 w-3 bg-[#FFCC00]"
                  style={{ transform: 'skewX(-18deg)' }}
                />
                <img
                  src="/promo-parts.jpg"
                  alt=""
                  className="w-full h-full object-cover opacity-55 [mask-image:linear-gradient(90deg,transparent_8%,black_45%)]"
                />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left md:pr-56 lg:pr-64">
                <div className="md:pl-14 lg:pl-20 max-w-xl">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    Let&apos;s Grow <span className="text-[#FFCC00]">Together</span>
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-200">
                    Join Kabadiwala.com and experience the best platform for
                    buying and selling spare parts.
                  </p>
                </div>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition hover:scale-[1.03] shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </section>
          </RevealOnScroll>
        </div>
      </main>

      <Footer />
    </div>
  );
}
