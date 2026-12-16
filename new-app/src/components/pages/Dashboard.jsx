import { useEffect, useRef, useState } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  MapPin,
  LayoutGrid,
  CheckCircle2,
  ArrowRight,
  Plus,
  Star,
  ShieldCheck,
  Handshake,
  Headphones,
  Zap,
  Flame,
  Heart,
  Clock,
  ShoppingCart,
  Wrench,
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const HERO_SLIDES = [
  {
    id: 'earthmover',
    badge: 'VERIFIED HEAVY EQUIPMENT & PARTS',
    titleTop: 'Earthmover & Poclain',
    titleHighlight: 'Parts & Service',
    subtitle: 'Yellow JCB, Excavator & Hydraulic Parts from Verified Yards',
    features: [
      'Genuine Parts',
      'Best Price',
      'Trusted Buyers & Sellers',
      'On-Site Service',
    ],
    image: '/hero-banner-v3.png',
  },
  {
    id: 'commercial',
    badge: 'PAN-INDIA COMMERCIAL FLEET HUB',
    titleTop: 'Commercial & Tractor',
    titleHighlight: 'Parts & Service',
    subtitle: 'Verified HYVA, Tipper & Tractor Spare Parts Across India',
    features: [
      '100% Verified Yards',
      'Pan-India Delivery',
      'Direct Seller Deals',
      '24/7 Expert Support',
    ],
    image: '/hero-banner-v2.png',
  },
  {
    id: 'automotive',
    badge: 'OEM & AFTERMARKET SPARES',
    titleTop: 'Genuine Car & SUV',
    titleHighlight: 'Spare Parts',
    subtitle: 'Headlights, Brake Discs, Batteries & Suspension Assemblies',
    features: [
      'OEM Quality Parts',
      'Best Yard Pricing',
      'Safe Transactions',
      'Quick Dispatch',
    ],
    image: '/hero-banner.png',
  },
];

const EXTENDED_SLIDES = [
  HERO_SLIDES[HERO_SLIDES.length - 1],
  ...HERO_SLIDES,
  HERO_SLIDES[0],
];

const LISTINGS = [
  {
    id: 1,
    title: 'Car Headlight Assembly',
    price: '₹ 4,500',
    location: 'Bhubaneswar',
    timeAgo: '6 hrs ago',
    category: 'Car',
    image: '/listing-headlight.jpg',
  },
  {
    id: 2,
    title: 'Brake Disc',
    price: '₹ 2,200',
    location: 'Bhubaneswar',
    timeAgo: '7 hrs ago',
    category: 'Car',
    image: '/listing-brakedisc.jpg',
  },
  {
    id: 3,
    title: 'Car Door Panel',
    price: '₹ 3,000',
    location: 'Bhubaneswar',
    timeAgo: '9 hrs ago',
    category: 'Car',
    image: null,
  },
  {
    id: 4,
    title: 'Bike Engine',
    price: '₹ 8,500',
    location: 'Bhubaneswar',
    timeAgo: '10 hrs ago',
    category: 'Bike',
    image: '/listing-engine.jpg',
  },
];

function RevealOnScroll({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CategoryIllustration({ type }) {
  switch (type) {
    case 'cycle':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <circle cx="20" cy="33" r="10.5" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="60" cy="33" r="10.5" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="20" cy="33" r="2.2" fill="#16A34A" />
          <circle cx="60" cy="33" r="2.2" fill="#16A34A" />
          <path
            d="M20 33L34 19H50L60 33M34 19L39 33H20M50 19L53 12H58M31 15H38"
            fill="none"
            stroke="#16A34A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bike':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <circle cx="20" cy="34" r="9.5" fill="#1E293B" />
          <circle cx="20" cy="34" r="5" fill="#CBD5E1" />
          <circle cx="60" cy="34" r="9.5" fill="#1E293B" />
          <circle cx="60" cy="34" r="5" fill="#CBD5E1" />
          <path
            d="M20 34L33 22L49 20L60 34"
            fill="none"
            stroke="#334155"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M26 21C30 16 40 16 48 18L55 12H60"
            fill="none"
            stroke="#DC2626"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="33" y="24" width="13" height="8" rx="2" fill="#64748B" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <path
            d="M12 31L17 22C19 19 23 17 28 17H49C54 17 58 19 61 23L68 25C71 26 72 28 72 31V34H12V31Z"
            fill="#CBD5E1"
            stroke="#64748B"
            strokeWidth="1.5"
          />
          <path d="M24 23L28 19H47L53 23H24Z" fill="#334155" />
          <circle cx="23" cy="34" r="6" fill="#1E293B" />
          <circle cx="23" cy="34" r="2.8" fill="#E2E8F0" />
          <circle cx="59" cy="34" r="6" fill="#1E293B" />
          <circle cx="59" cy="34" r="2.8" fill="#E2E8F0" />
          <rect x="65" y="26" width="5" height="3" rx="1" fill="#FACC15" />
        </svg>
      );
    case 'transport':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <rect x="10" y="14" width="38" height="19" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
          <path
            d="M48 18H61L68 25V33H48V18Z"
            fill="#2563EB"
            stroke="#1D4ED8"
            strokeWidth="1.2"
          />
          <path d="M51 20H59L64 25H51V20Z" fill="#BAE6FD" />
          <circle cx="22" cy="35" r="5.5" fill="#1E293B" />
          <circle cx="22" cy="35" r="2.5" fill="#CBD5E1" />
          <circle cx="58" cy="35" r="5.5" fill="#1E293B" />
          <circle cx="58" cy="35" r="2.5" fill="#CBD5E1" />
        </svg>
      );
    case 'bus':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <rect x="10" y="13" width="60" height="21" rx="4" fill="#DC2626" />
          <rect x="14" y="17" width="11" height="7" rx="1" fill="#E0F2FE" />
          <rect x="27" y="17" width="11" height="7" rx="1" fill="#E0F2FE" />
          <rect x="40" y="17" width="11" height="7" rx="1" fill="#E0F2FE" />
          <rect x="53" y="17" width="13" height="10" rx="1.5" fill="#BAE6FD" />
          <rect x="10" y="28" width="60" height="2.5" fill="#FACC15" />
          <circle cx="22" cy="36" r="5" fill="#1E293B" />
          <circle cx="22" cy="36" r="2.2" fill="#CBD5E1" />
          <circle cx="58" cy="36" r="5" fill="#1E293B" />
          <circle cx="58" cy="36" r="2.2" fill="#CBD5E1" />
        </svg>
      );
    case 'tractor':
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <rect x="22" y="12" width="16" height="13" rx="2" fill="#16A34A" />
          <rect x="25" y="14" width="10" height="7" rx="1" fill="#BAE6FD" />
          <path d="M38 19H57L60 28H35V19Z" fill="#15803D" />
          <rect x="52" y="12" width="2.5" height="8" rx="1" fill="#334155" />
          <circle cx="27" cy="32" r="9.5" fill="#1E293B" />
          <circle cx="27" cy="32" r="4.5" fill="#FACC15" />
          <circle cx="56" cy="35" r="6" fill="#1E293B" />
          <circle cx="56" cy="35" r="2.8" fill="#FACC15" />
        </svg>
      );
    case 'earthmover':
    default:
      return (
        <svg viewBox="0 0 80 48" className="w-16 h-11" aria-hidden="true">
          <rect x="14" y="33" width="32" height="7" rx="3.5" fill="#334155" />
          <circle cx="19" cy="36.5" r="2" fill="#94A3B8" />
          <circle cx="30" cy="36.5" r="2" fill="#94A3B8" />
          <circle cx="41" cy="36.5" r="2" fill="#94A3B8" />
          <rect x="17" y="19" width="22" height="14" rx="2.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
          <rect x="25" y="21" width="11" height="8" rx="1" fill="#BAE6FD" />
          <path
            d="M39 24L53 12L64 25L60 31L54 27"
            fill="none"
            stroke="#EAB308"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M60 29L68 32L63 37L57 34Z" fill="#475569" />
        </svg>
      );
  }
}

function DoorPanelIllustration() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-100 via-white to-slate-200/70 flex items-center justify-center p-4">
      <svg viewBox="0 0 200 150" className="w-40 h-32 drop-shadow-md" aria-hidden="true">
        <defs>
          <linearGradient id="doorMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="doorGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="138" rx="64" ry="6" fill="#0F172A" opacity="0.12" />
        <path
          d="M52 16H144C151 16 156 21 156 28V122C156 129 151 134 144 134H46C36 134 28 126 28 116V74L47 22C48 18 50 16 52 16Z"
          fill="url(#doorMetal)"
          stroke="#475569"
          strokeWidth="2.5"
        />
        <path
          d="M57 25H139C143 25 146 28 146 32V64H42L57 25Z"
          fill="url(#doorGlass)"
          stroke="#475569"
          strokeWidth="2"
        />
        <path d="M63 30L50 58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M74 30L64 53" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
        <rect x="46" y="76" width="90" height="18" rx="5" fill="#475569" stroke="#64748B" strokeWidth="1.2" />
        <rect x="54" y="82" width="34" height="6" rx="3" fill="#1E293B" />
        <circle cx="56" cy="112" r="13" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
        <circle cx="56" cy="112" r="6" fill="#475569" />
        <rect x="112" y="106" width="28" height="14" rx="4" fill="#475569" stroke="#64748B" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

const CATEGORIES = [
  { id: 'Cycle', label: 'Cycle', type: 'cycle' },
  { id: 'Bike', label: 'Bike', type: 'bike' },
  { id: 'Car', label: 'Car', type: 'car' },
  { id: 'Transport', label: 'Transport', type: 'transport' },
  { id: 'Bus', label: 'Bus', type: 'bus' },
  { id: 'Tractor', label: 'Tractor', type: 'tractor' },
  { id: 'Earthmover', label: 'Earthmover', type: 'earthmover' },
];

export default function Dashboard({ user, onLogout }) {
  // trackIndex 1..HERO_SLIDES.length are real slides; 0 and length+1 are loop clones
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All India');
  const [activeCategoryCard, setActiveCategoryCard] = useState(null);
  const [wishlist, setWishlist] = useState({});

  const activeSlide =
    (trackIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;

  const goToNextSlide = () => {
    setIsTransitioning(true);
    setTrackIndex((prev) =>
      prev >= HERO_SLIDES.length + 1 ? HERO_SLIDES.length + 1 : prev + 1
    );
  };

  const goToPrevSlide = () => {
    setIsTransitioning(true);
    setTrackIndex((prev) => (prev <= 0 ? 0 : prev - 1));
  };

  useEffect(() => {
    if (isHeroPaused) return undefined;
    const timer = setInterval(() => {
      goToNextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [isHeroPaused]);

  const handleTrackTransitionEnd = () => {
    if (trackIndex === HERO_SLIDES.length + 1) {
      setIsTransitioning(false);
      setTrackIndex(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitioning(true));
      });
    } else if (trackIndex === 0) {
      setIsTransitioning(false);
      setTrackIndex(HERO_SLIDES.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitioning(true));
      });
    }
  };

  const handlePrevSlide = () => {
    goToPrevSlide();
  };

  const handleNextSlide = () => {
    goToNextSlide();
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredListings = LISTINGS.filter((item) => {
    const matchesQuery =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesCategory =
      !activeCategoryCard ||
      item.category.toLowerCase() === activeCategoryCard.toLowerCase();
    return matchesQuery && matchesCategory;
  });

  const displayListings =
    filteredListings.length > 0 ? filteredListings : LISTINGS;

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F5F8FC] text-slate-900">
      <Header user={user} onLogout={onLogout} />

      <main className="flex-1 w-full">
        {/* Full-Width Hero Carousel Banner (Auto-scrolls smoothly every 3s) */}
        <section
          className="relative w-full bg-gradient-to-r from-[#071A3E] via-[#0B234E] to-[#081C40] overflow-hidden"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
        >
          <div className="relative w-full h-[390px] sm:h-[440px] lg:h-[490px] overflow-hidden">
            {/* Infinite Loop Sliding Track */}
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className={`flex h-full ${
                isTransitioning
                  ? 'transition-transform duration-700 ease-in-out'
                  : ''
              }`}
              style={{ transform: `translateX(-${trackIndex * 100}%)` }}
            >
              {EXTENDED_SLIDES.map((slide, idx) => (
                <div
                  key={`${slide.id}-${idx}`}
                  className="relative w-full h-full shrink-0 overflow-hidden"
                >
                  {/* Full uncropped image height aligned right with smooth left feather blend */}
                  <div className="absolute inset-0 flex justify-end items-center pointer-events-none">
                    <img
                      src={slide.image}
                      alt={`${slide.titleTop} ${slide.titleHighlight}`}
                      className="h-full w-full md:w-auto max-w-none object-contain object-right select-none [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_100%)]"
                    />
                  </div>

                  {/* Subtle left text-readability gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#071A3E]/95 via-[#071A3E]/50 via-40% to-transparent" />

                  {/* Hero Content */}
                  <div className="relative z-10 w-full h-full px-6 sm:px-12 lg:px-16 flex flex-col justify-center">
                    <div className="max-w-xl">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFCC00] text-xs font-bold tracking-wider uppercase mb-3.5 backdrop-blur-xs">
                        {slide.badge}
                      </span>

                      <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-sm">
                        {slide.titleTop}
                        <span className="block text-[#FFCC00]">
                          {slide.titleHighlight}
                        </span>
                      </h1>
                      <p className="mt-3 text-sm sm:text-base lg:text-[17px] text-slate-100 max-w-lg leading-relaxed">
                        {slide.subtitle}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 max-w-md">
                        {slide.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2 text-xs sm:text-sm text-white font-medium"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] hover:scale-[1.03] active:scale-[0.99] text-[#0B1B3A] font-bold text-sm sm:text-[15px] px-6 py-3 rounded-full shadow-[0_10px_25px_rgba(255,204,0,0.35)] transition-all cursor-pointer"
                        >
                          <span>Start Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous slide"
              className="absolute z-20 left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next slide"
              className="absolute z-20 right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute z-20 bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setIsTransitioning(true);
                    setTrackIndex(idx + 1);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'w-7 bg-[#FFCC00]'
                      : 'w-2.5 bg-white/60 hover:bg-white/90'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Full-Width Overlapping Floating Search Bar */}
        <div className="w-full px-4 sm:px-8 lg:px-12 -mt-8 relative z-20 animate-fade-slide-up">
          <div className="bg-white rounded-2xl shadow-[0_14px_38px_rgba(11,27,58,0.10)] border border-slate-200/80 p-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 py-2">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for parts, vehicles or services..."
                className="w-full text-sm sm:text-[15px] text-slate-800 placeholder-slate-400 focus:outline-none"
              />
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-200" />

            <div className="flex items-center gap-2 px-3">
              <LayoutGrid className="w-4 h-4 text-slate-500 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
                className="bg-transparent text-sm font-medium text-slate-700 py-2 pr-2 focus:outline-none cursor-pointer"
              >
                <option>All Categories</option>
                <option>Spare Parts</option>
                <option>Vehicles</option>
                <option>Services</option>
                <option>Earthmover</option>
              </select>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-200" />

            <div className="flex items-center gap-2 px-3">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                aria-label="Filter by location"
                className="bg-transparent text-sm font-medium text-slate-700 py-2 pr-2 focus:outline-none cursor-pointer"
              >
                <option>All India</option>
                <option>Bhubaneswar</option>
                <option>Delhi NCR</option>
                <option>Mumbai</option>
                <option>Bengaluru</option>
              </select>
            </div>

            <button
              type="button"
              className="bg-[#FFCC00] hover:bg-[#F2C000] active:scale-[0.98] text-[#0B1B3A] font-bold text-sm px-7 py-3 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shrink-0 shadow-xs"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Full-Width Main Content Container */}
        <div className="w-full px-4 sm:px-8 lg:px-12 py-10 space-y-11">
          {/* Browse Categories */}
          <RevealOnScroll>
            <section>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px flex-1 max-w-[240px] bg-gradient-to-r from-transparent to-[#F5C518]/70" />
                <h2 className="text-xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
                  Browse Categories
                </h2>
                <div className="h-px flex-1 max-w-[240px] bg-gradient-to-l from-transparent to-[#F5C518]/70" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5 sm:gap-4">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategoryCard === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        setActiveCategoryCard(isActive ? null : cat.id)
                      }
                      className={`group bg-white rounded-2xl border py-5 px-3 flex flex-col items-center justify-between gap-3 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'border-[#F5C518] ring-2 ring-[#FFCC00]/30 shadow-md -translate-y-1'
                          : 'border-slate-200/80 hover:border-slate-300 hover:shadow-md hover:-translate-y-1'
                      }`}
                    >
                      <div className="h-12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <CategoryIllustration type={cat.type} />
                      </div>
                      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                        <span>{cat.label}</span>
                        <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-[#FFCC00]/30 group-hover:text-slate-900 transition-colors">
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}

                {/* Add vehicle dashed card */}
                <button
                  type="button"
                  className="group bg-white/80 hover:bg-blue-50/70 rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-400 py-5 px-3 flex flex-col items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="h-12 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Plus className="w-5 h-5 stroke-[2.5]" />
                    </span>
                  </div>
                  <span className="text-[13px] font-semibold text-slate-700">
                    Add vehicle
                  </span>
                </button>
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[13px] text-slate-500">
                <p>Tap any vehicle icon to view its companies and listings</p>
                <button
                  type="button"
                  onClick={() => setActiveCategoryCard(null)}
                  className="font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  {activeCategoryCard ? 'Reset Filter' : 'Manage'}
                </button>
              </div>
            </section>
          </RevealOnScroll>

          {/* Popular Brands Strip */}
          <RevealOnScroll delay={60}>
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4 hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 shrink-0">
                <Star className="w-4 h-4 fill-[#FFCC00] text-[#FFCC00]" />
                <span>Popular Brands:</span>
              </div>

              <div className="flex flex-wrap items-center justify-around flex-1 gap-5 sm:gap-8 px-2">
                <span className="text-sm sm:text-[15px] font-extrabold tracking-tight text-[#1E3A8A] hover:scale-105 transition-transform cursor-pointer">
                  MARUTI <span className="text-[#DC2626]">SUZUKI</span>
                </span>

                <div className="flex items-center gap-1.5 text-[#0F3D75] font-bold text-sm sm:text-[15px] hover:scale-105 transition-transform cursor-pointer">
                  <span className="inline-flex items-center justify-center w-6 h-4 rounded-full border border-[#0F3D75] text-[10px] font-black italic">
                    H
                  </span>
                  <span>HYUNDAI</span>
                </div>

                <span className="text-sm sm:text-[15px] font-extrabold tracking-wide text-[#0F2C59] hover:scale-105 transition-transform cursor-pointer">
                  TATA MOTORS
                </span>

                <span className="text-sm sm:text-[15px] font-extrabold text-[#B91C1C] hover:scale-105 transition-transform cursor-pointer">
                  Mahindra
                </span>

                <span className="text-sm sm:text-[15px] font-black italic text-[#1D4ED8] hover:scale-105 transition-transform cursor-pointer">
                  TVS <span className="text-[#DC2626] not-italic">&bull;</span>
                </span>

                <span className="text-sm sm:text-[15px] font-serif font-extrabold tracking-wide text-[#991B1B] hover:scale-105 transition-transform cursor-pointer">
                  ROYAL ENFIELD
                </span>
              </div>

              <a
                href="#brands"
                className="text-[13px] font-semibold text-slate-600 hover:text-[#2563EB] flex items-center gap-0.5 shrink-0"
              >
                <span>and more...</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </section>
          </RevealOnScroll>

          {/* Why Choose Kabadiwala? */}
          <RevealOnScroll delay={80}>
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#ECF3FE] via-[#F7FAFF] to-[#ECF3FE] border border-blue-100 px-6 sm:px-10 py-9">
              <svg
                className="pointer-events-none hidden md:block absolute -left-2 bottom-0 w-48 h-24 text-slate-400/15"
                viewBox="0 0 180 90"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22 65L35 38C40 28 50 24 62 24H118C130 24 138 30 146 40L166 46C172 48 175 54 175 62V70H22V65Z" />
                <circle cx="52" cy="70" r="14" />
                <circle cx="142" cy="70" r="14" />
              </svg>
              <svg
                className="pointer-events-none hidden md:block absolute right-6 top-2 w-28 h-28 text-blue-400/15"
                viewBox="0 0 100 100"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="55" cy="48" r="24" />
                <circle cx="24" cy="72" r="14" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-4 mb-7">
                  <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#F5C518]/70" />
                  <h2 className="text-xl sm:text-[24px] font-bold text-slate-900">
                    Why Choose Kabadiwala?
                  </h2>
                  <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#F5C518]/70" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/90">
                  <div className="group flex flex-col items-center text-center px-6 py-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <p className="text-[15px] font-bold text-slate-800">
                      100% Genuine
                      <span className="block text-[13px] font-medium text-slate-600 mt-0.5">
                        Parts
                      </span>
                    </p>
                  </div>

                  <div className="group flex flex-col items-center text-center px-6 py-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform">
                      <Handshake className="w-6 h-6" />
                    </div>
                    <p className="text-[15px] font-bold text-slate-800">
                      Safe &amp; Secure
                      <span className="block text-[13px] font-medium text-slate-600 mt-0.5">
                        Transactions
                      </span>
                    </p>
                  </div>

                  <div className="group flex flex-col items-center text-center px-6 py-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform">
                      <Headphones className="w-6 h-6" />
                    </div>
                    <p className="text-[15px] font-bold text-slate-800">
                      Expert Assistance
                      <span className="block text-[13px] font-medium text-slate-600 mt-0.5">
                        24x7
                      </span>
                    </p>
                  </div>

                  <div className="group flex flex-col items-center text-center px-6 py-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-500 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform">
                      <Zap className="w-6 h-6 fill-amber-400" />
                    </div>
                    <p className="text-[15px] font-bold text-slate-800">
                      Fast &amp; Easy
                      <span className="block text-[13px] font-medium text-slate-600 mt-0.5">
                        Buying
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </RevealOnScroll>

          {/* Latest Listings */}
          <RevealOnScroll delay={80}>
            <section>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Flame className="w-6 h-6 text-orange-500 fill-orange-500" />
                  <h2 className="text-xl sm:text-[26px] font-bold text-slate-900">
                    Latest Listings
                  </h2>
                </div>

                <a
                  href="#listings"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-[13px] font-semibold text-[#2563EB] shadow-2xs transition hover:shadow-sm"
                >
                  <span>View All Listings</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                {displayListings.map((item) => {
                  const isWishlisted = Boolean(wishlist[item.id]);
                  return (
                    <div
                      key={item.id}
                      className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      <div className="relative h-52 bg-slate-100 overflow-hidden">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                            <DoorPanelIllustration />
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id)}
                          aria-label={`Save ${item.title} to wishlist`}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center text-slate-500 hover:text-rose-500 hover:scale-110 transition cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isWishlisted ? 'fill-rose-500 text-rose-500' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                        <div>
                          <h3 className="text-base font-bold text-slate-900 truncate">
                            {item.title}
                          </h3>
                          <p className="text-xl font-extrabold text-[#15803D] mt-1">
                            {item.price}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between text-[13px] text-slate-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              {item.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              {item.timeAgo}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="w-full bg-[#FFCC00] hover:bg-[#F2C000] active:scale-[0.98] text-[#0B1B3A] font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-2xs"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Buy Now</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </RevealOnScroll>

          {/* Bottom 3 Promo Cards */}
          <RevealOnScroll delay={100}>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 pb-2">
              {/* Card 1: Our Services */}
              <div className="group relative rounded-2xl overflow-hidden bg-[#0E244D] text-white min-h-[240px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <img
                  src="/service-mechanic.jpg"
                  alt="Automotive service mechanic"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A1C3F]/90 via-[#0A1C3F]/55 to-transparent" />

                <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-[#FFCC00]/20 text-[#FFCC00] flex items-center justify-center">
                        <Wrench className="w-4 h-4" />
                      </span>
                      <h3 className="text-[22px] font-bold">
                        Our <span className="text-[#FFCC00]">Services</span>
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-slate-100">
                      {[
                        'General Service',
                        'Engine Repair',
                        'AC Service',
                        'Electrical Work',
                      ].map((srv) => (
                        <li key={srv} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-sm px-5 py-2.5 rounded-full transition hover:scale-[1.03] cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2: Want to Sell or Purchase? */}
              <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#F3F8FF] via-[#F9FBFF] to-[#E6F0FD] border border-blue-100 p-6 sm:p-7 min-h-[240px] flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div>
                  <h3 className="text-[22px] font-extrabold text-slate-900">
                    Want to Sell or Purchase?
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 max-w-xs">
                    Post Your Ad Free &amp; Get the Best Deals!
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition hover:scale-[1.03] cursor-pointer"
                  >
                    <span>Post Your Ad Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <svg
                  viewBox="0 0 90 80"
                  className="w-24 h-24 absolute right-5 bottom-3 pointer-events-none animate-gentle-float"
                  aria-hidden="true"
                >
                  <path
                    d="M22 40L58 20V60L22 46V40Z"
                    fill="#FACC15"
                    stroke="#EAB308"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="58" cy="40" rx="6" ry="20" fill="#2563EB" />
                  <rect x="14" y="38" width="10" height="10" rx="3" fill="#1D4ED8" />
                  <path d="M26 48L31 64H24L20 48Z" fill="#1E40AF" />
                  <path
                    d="M68 28L75 23M70 40H79M68 52L75 57"
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Card 3: Find the Right Parts */}
              <div className="group relative rounded-2xl overflow-hidden bg-[#0E285B] text-white min-h-[240px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <img
                  src="/promo-parts.jpg"
                  alt="Find the right automotive spare parts"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A204C]/75 via-[#0A204C]/25 to-transparent" />

                <div className="relative z-10 p-6 sm:p-7">
                  <h3 className="text-[22px] font-extrabold leading-snug max-w-[280px]">
                    Find the Right Parts for Your Vehicle
                  </h3>
                  <p className="text-sm text-slate-100 mt-1.5">
                    Quality Parts. Better Performance.
                  </p>
                </div>
              </div>
            </section>
          </RevealOnScroll>
        </div>
      </main>

      <Footer />
    </div>
  );
}
