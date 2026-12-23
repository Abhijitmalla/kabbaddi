import { useEffect, useRef, useState } from 'react';
import {
  Home,
  ChevronDown,
  ChevronRight,
  Heart,
  Bell,
  Plus,
  UserCircle2,
  Menu,
  X,
  Wrench,
  Settings,
  Wind,
  Zap,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Phone,
  Truck,
  User,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '/', active: true, hasDropdown: false },
  { label: 'Spare Parts', href: 'spare-parts', active: false, hasDropdown: true },
  { label: 'Vehicles', href: '/vehicles', active: false, hasDropdown: false },
  { label: 'Services', href: '/#services', active: false, hasDropdown: true },
  { label: 'About', href: '/about', active: false, hasDropdown: false },
  { label: 'Contact', href: '/contact', active: false, hasDropdown: false },
];

const SERVICE_DROPDOWN_ITEMS = [
  {
    label: 'General Service',
    description: 'Routine inspection & periodic maintenance',
    href: '/#services',
    icon: Wrench,
    subServices: [
      'Oil & Filter Change',
      'Brake & Clutch Inspection',
      'Wheel Alignment & Balancing',
      'Full Periodic Maintenance',
    ],
  },
  {
    label: 'Engine Repair',
    description: 'Diagnostics, overhaul & heavy machinery care',
    href: '/#services',
    icon: Settings,
    subServices: [
      'Engine Overhaul & Rebuild',
      'ECU & Diagnostics Scan',
      'Hydraulic & Poclain Pump Service',
      'Transmission & Gearbox Repair',
    ],
  },
  {
    label: 'AC Service',
    description: 'Cooling check, gas refill & compressor repair',
    href: '/#services',
    icon: Wind,
    subServices: [
      'AC Gas Refill & Leak Test',
      'Compressor & Condenser Repair',
      'Cabin Filter Cleaning',
      'Blower & Cooling Diagnostics',
    ],
  },
  {
    label: 'Electrical Work',
    description: 'Wiring, battery, alternator & sensor fixes',
    href: '/#services',
    icon: Zap,
    subServices: [
      'Battery Replacement & Testing',
      'Alternator & Starter Repair',
      'ECU Wiring & Fuse Diagnostics',
      'Headlight & Sensor Calibration',
    ],
  },
];

const VEHICLE_TYPES = [
  'Car / SUV',
  'Bike / Scooter',
  'Truck / Commercial',
  'Earthmover / Excavator',
  'Tractor',
];

const MODAL_INPUT_CLASS =
  'w-full py-2.5 text-xs bg-slate-50/90 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#FFCC00]/45 focus:border-[#0B1E42] transition';

const INITIAL_BOOKING_FORM = {
  fullName: '',
  phone: '',
  vehicleType: VEHICLE_TYPES[0],
  serviceCategory: SERVICE_DROPDOWN_ITEMS[0].label,
  subService: SERVICE_DROPDOWN_ITEMS[0].subServices[0],
  preferredDate: '',
  location: '',
  notes: '',
};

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
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExpandedService, setMobileExpandedService] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState(INITIAL_BOOKING_FORM);
  const [bookingError, setBookingError] = useState('');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const servicesMenuRef = useRef(null);

  const selectedServiceObj =
    SERVICE_DROPDOWN_ITEMS.find(
      (item) => item.label === bookingForm.serviceCategory
    ) || SERVICE_DROPDOWN_ITEMS[0];

  const openBookingModal = (serviceLabel, subServiceLabel) => {
    const matchedService =
      SERVICE_DROPDOWN_ITEMS.find((item) => item.label === serviceLabel) ||
      SERVICE_DROPDOWN_ITEMS[0];
    setBookingForm({
      ...INITIAL_BOOKING_FORM,
      fullName: user?.fullName || '',
      serviceCategory: matchedService.label,
      subService: subServiceLabel || matchedService.subServices[0],
    });
    setBookingError('');
    setBookingSubmitted(false);
    setServicesMenuOpen(false);
    setHoveredService(null);
    setMobileServicesOpen(false);
    setMobileMenuOpen(false);
    setBookingModalOpen(true);
  };

  const handleBookingFieldChange = (field, value) => {
    setBookingError('');
    if (field === 'serviceCategory') {
      const nextService =
        SERVICE_DROPDOWN_ITEMS.find((item) => item.label === value) ||
        SERVICE_DROPDOWN_ITEMS[0];
      setBookingForm((prev) => ({
        ...prev,
        serviceCategory: value,
        subService: nextService.subServices[0],
      }));
      return;
    }
    setBookingForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.fullName.trim()) {
      setBookingError('Please enter your full name.');
      return;
    }
    if (!bookingForm.phone.trim()) {
      setBookingError('Please enter your phone number.');
      return;
    }
    setBookingError('');
    setBookingSubmitted(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(event.target)
      ) {
        setServicesMenuOpen(false);
        setHoveredService(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setServicesMenuOpen(false);
        setHoveredService(null);
        setBookingModalOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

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
            if (item.label === 'Services') {
              return (
                <div
                  key={item.label}
                  ref={servicesMenuRef}
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => {
                    setServicesMenuOpen(false);
                    setHoveredService(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={servicesMenuOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesMenuOpen((prev) => !prev)}
                    className={`flex items-center gap-1.5 transition-colors whitespace-nowrap px-1.5 py-1.5 cursor-pointer ${
                      isCurrent || servicesMenuOpen
                        ? 'text-[#FFCC00] font-bold'
                        : 'hover:text-[#FFCC00]'
                    } ${
                      isCurrent ? 'border-b-2 border-[#FFCC00]' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        servicesMenuOpen
                          ? 'rotate-180 text-[#FFCC00]'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>

                  {servicesMenuOpen && (
                    <div className="absolute left-0 top-full pt-2.5 w-80 z-50">
                      <div className="relative bg-white text-slate-900 rounded-2xl shadow-[0_22px_55px_rgba(11,30,66,0.22)] border border-slate-200/90 animate-dropdown-item">
                        <div className="px-4 py-3 bg-gradient-to-r from-[#081736] via-[#0B1E42] to-[#132F66] text-white flex items-center justify-between rounded-t-2xl">
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#FFCC00]">
                              Our Services
                            </span>
                            <p className="text-[11px] text-slate-300 mt-0.5">
                              Hover a category to explore
                            </p>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold text-slate-100">
                            Verified Experts
                          </span>
                        </div>

                        <div className="p-2.5 space-y-1">
                          {SERVICE_DROPDOWN_ITEMS.map((service) => {
                            const ServiceIcon = service.icon;
                            const isSubOpen = hoveredService === service.label;
                            return (
                              <div
                                key={service.label}
                                className="relative"
                                onMouseEnter={() =>
                                  setHoveredService(service.label)
                                }
                              >
                                <a
                                  href={service.href}
                                  onClick={() => {
                                    setServicesMenuOpen(false);
                                    setHoveredService(null);
                                  }}
                                  className={`flex items-center justify-between gap-2.5 p-2.5 rounded-xl border transition-all group ${
                                    isSubOpen
                                      ? 'bg-[#FFFBEB] border-[#FFCC00]/65 shadow-xs'
                                      : 'border-transparent hover:bg-slate-50'
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span
                                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                        isSubOpen
                                          ? 'bg-[#FFCC00] text-[#0B1B3A] shadow-xs'
                                          : 'bg-[#0B1E42]/8 text-[#0B1E42] group-hover:bg-[#FFCC00] group-hover:text-[#0B1B3A]'
                                      }`}
                                    >
                                      <ServiceIcon className="w-4 h-4 stroke-[2]" />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-xs font-bold text-slate-900">
                                        {service.label}
                                      </p>
                                      <p className="text-[11px] text-slate-500 leading-snug line-clamp-1">
                                        {service.description}
                                      </p>
                                    </div>
                                  </div>
                                  <span
                                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                                      isSubOpen
                                        ? 'bg-[#0B1E42] text-[#FFCC00] translate-x-0.5'
                                        : 'text-slate-400 group-hover:text-[#0B1E42]'
                                    }`}
                                  >
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </span>
                                </a>

                                {/* Right-side Sub-Dropdown */}
                                {isSubOpen && (
                                  <div className="absolute left-full top-0 pl-2.5 w-72 z-50">
                                    <div className="bg-white text-slate-900 rounded-2xl shadow-[0_22px_55px_rgba(11,30,66,0.22)] border border-slate-200/90 overflow-hidden animate-submenu-in">
                                      <div className="px-4 py-2.5 bg-gradient-to-r from-[#081736] to-[#132F66] text-white flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <ServiceIcon className="w-3.5 h-3.5 text-[#FFCC00]" />
                                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFCC00]">
                                            {service.label}
                                          </span>
                                        </div>
                                        <span className="text-[10px] text-slate-300 font-medium">
                                          Select to book
                                        </span>
                                      </div>

                                      <div className="p-2 space-y-0.5">
                                        {service.subServices.map((sub) => (
                                          <button
                                            key={sub}
                                            type="button"
                                            onClick={() =>
                                              openBookingModal(
                                                service.label,
                                                sub
                                              )
                                            }
                                            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-slate-700 hover:bg-[#FFFBEB] hover:text-[#0B1E42] transition cursor-pointer group"
                                          >
                                            <span className="flex items-center gap-2.5 min-w-0">
                                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-[#FFCC00] group-hover:scale-125 transition-all shrink-0" />
                                              <span className="truncate">
                                                {sub}
                                              </span>
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0B1E42] bg-[#FFCC00]/80 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                              Book
                                              <ArrowRight className="w-2.5 h-2.5" />
                                            </span>
                                          </button>
                                        ))}
                                      </div>

                                      <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                                        <a
                                          href={service.href}
                                          onClick={() => {
                                            setServicesMenuOpen(false);
                                            setHoveredService(null);
                                          }}
                                          className="text-[11px] font-semibold text-slate-500 hover:text-[#0B1E42] transition"
                                        >
                                          View all in Services
                                        </a>
                                        <ArrowRight className="w-3 h-3 text-slate-400" />
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div
                          onMouseEnter={() => setHoveredService(null)}
                          className="p-2.5 bg-slate-50/90 border-t border-slate-100 rounded-b-2xl"
                        >
                          <button
                            type="button"
                            onClick={() => openBookingModal()}
                            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] shadow-xs transition cursor-pointer group"
                          >
                            <span className="flex items-center gap-2.5 text-left">
                              <span className="w-7 h-7 rounded-lg bg-[#0B1B3A]/10 flex items-center justify-center shrink-0">
                                <Calendar className="w-3.5 h-3.5 stroke-[2.2]" />
                              </span>
                              <span>
                                <span className="block text-xs font-extrabold leading-tight">
                                  Book a Service
                                </span>
                                <span className="block text-[10px] font-semibold text-[#0B1B3A]/75">
                                  Schedule workshop or doorstep visit
                                </span>
                              </span>
                            </span>
                            <ArrowRight className="w-4 h-4 stroke-[2.4] group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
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
              if (item.label === 'Services') {
                return (
                  <button
                    key={item.label}
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium cursor-pointer ${
                      isCurrent || mobileServicesOpen
                        ? 'bg-[#FFCC00] text-[#0B1B3A] font-semibold'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                );
              }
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
          {mobileServicesOpen && (
            <div className="rounded-xl bg-[#0B1E42] border border-white/10 p-2 space-y-1">
              {SERVICE_DROPDOWN_ITEMS.map((service) => {
                const ServiceIcon = service.icon;
                const isExpanded = mobileExpandedService === service.label;
                return (
                  <div key={service.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedService((prev) =>
                          prev === service.label ? null : service.label
                        )
                      }
                      className="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-xs text-slate-200 hover:bg-white/10 hover:text-[#FFCC00] transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <ServiceIcon className="w-3.5 h-3.5 text-[#FFCC00] shrink-0" />
                        <span>{service.label}</span>
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#FFCC00]' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-7 pr-2 pb-1 space-y-1">
                        {service.subServices.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => openBookingModal(service.label, sub)}
                            className="w-full text-left px-2.5 py-1.5 rounded-md text-[11px] text-slate-300 hover:bg-white/10 hover:text-[#FFCC00] transition cursor-pointer"
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => openBookingModal()}
                className="w-full mt-1 flex items-center justify-between px-3 py-2 rounded-lg bg-[#FFCC00] text-[#0B1B3A] font-bold text-xs cursor-pointer"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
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
      {/* Book a Service Modal */}
      {bookingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book a Service"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setBookingModalOpen(false);
            }
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-xl bg-white text-slate-900 rounded-2xl shadow-[0_25px_70px_rgba(4,14,35,0.45)] border border-slate-200 overflow-hidden animate-dropdown-item">
            <div className="bg-gradient-to-r from-[#081736] via-[#0B1E42] to-[#132F66] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#FFCC00] text-[#0B1B3A] flex items-center justify-center shrink-0 shadow-xs">
                  <Wrench className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold leading-tight">
                      Book a Service
                    </h2>
                    <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold text-[#FFCC00]">
                      Doorstep &amp; Workshop
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Schedule verified mechanic &amp; heavy-equipment support
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBookingModalOpen(false)}
                aria-label="Close service booking form"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookingSubmitted ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1E42]">
                    Service Request Confirmed!
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Our service coordinator will contact{' '}
                    <span className="font-semibold text-slate-800">
                      {bookingForm.phone}
                    </span>{' '}
                    shortly to confirm your slot.
                  </p>
                </div>

                <div className="bg-[#F4F8FE] border border-slate-200 rounded-xl p-3.5 text-left text-xs space-y-1.5">
                  <p>
                    <span className="font-semibold text-slate-600">
                      Customer:
                    </span>{' '}
                    <span className="font-bold text-slate-900">
                      {bookingForm.fullName}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-600">
                      Service:
                    </span>{' '}
                    <span className="font-bold text-slate-900">
                      {bookingForm.serviceCategory} &bull;{' '}
                      {bookingForm.subService}
                    </span>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-600">
                      Vehicle:
                    </span>{' '}
                    <span className="font-bold text-slate-900">
                      {bookingForm.vehicleType}
                    </span>
                  </p>
                  {bookingForm.preferredDate && (
                    <p>
                      <span className="font-semibold text-slate-600">
                        Preferred Date:
                      </span>{' '}
                      <span className="font-bold text-slate-900">
                        {bookingForm.preferredDate}
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setBookingSubmitted(false)}
                    className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Book Another
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingModalOpen(false)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#FFCC00] hover:bg-[#F2C000] text-xs font-bold text-[#0B1B3A] transition cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-5 sm:p-6 space-y-4">
                {bookingError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-3.5 py-2.5 rounded-xl font-medium">
                    {bookingError}
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Service Category
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SERVICE_DROPDOWN_ITEMS.map((item) => {
                      const CategoryIcon = item.icon;
                      const isActive =
                        bookingForm.serviceCategory === item.label;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() =>
                            handleBookingFieldChange(
                              'serviceCategory',
                              item.label
                            )
                          }
                          className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#0B1E42] border-[#0B1E42] text-white shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'bg-[#FFCC00] text-[#0B1B3A]'
                                : 'bg-white text-[#0B1E42]'
                            }`}
                          >
                            <CategoryIcon className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[11px] font-bold leading-tight">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="service-subservice"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Specific Service
                    </label>
                    <select
                      id="service-subservice"
                      value={bookingForm.subService}
                      onChange={(e) =>
                        handleBookingFieldChange('subService', e.target.value)
                      }
                      className={`${MODAL_INPUT_CLASS} px-3`}
                    >
                      {selectedServiceObj.subServices.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="service-vehicle"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Vehicle Type
                    </label>
                    <div className="relative">
                      <Truck className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="service-vehicle"
                        value={bookingForm.vehicleType}
                        onChange={(e) =>
                          handleBookingFieldChange(
                            'vehicleType',
                            e.target.value
                          )
                        }
                        className={`${MODAL_INPUT_CLASS} pl-9 pr-3`}
                      >
                        {VEHICLE_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="service-full-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="service-full-name"
                        type="text"
                        value={bookingForm.fullName}
                        onChange={(e) =>
                          handleBookingFieldChange('fullName', e.target.value)
                        }
                        placeholder="Enter your name"
                        className={`${MODAL_INPUT_CLASS} pl-9 pr-3`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="service-phone"
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) =>
                          handleBookingFieldChange('phone', e.target.value)
                        }
                        placeholder="10-digit mobile number"
                        className={`${MODAL_INPUT_CLASS} pl-9 pr-3`}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="service-date"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="service-date"
                        type="date"
                        value={bookingForm.preferredDate}
                        onChange={(e) =>
                          handleBookingFieldChange(
                            'preferredDate',
                            e.target.value
                          )
                        }
                        className={`${MODAL_INPUT_CLASS} pl-9 pr-3`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-location"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      City / Location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="service-location"
                        type="text"
                        value={bookingForm.location}
                        onChange={(e) =>
                          handleBookingFieldChange('location', e.target.value)
                        }
                        placeholder="e.g. Bhubaneswar"
                        className={`${MODAL_INPUT_CLASS} pl-9 pr-3`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Issue / Notes
                  </label>
                  <textarea
                    id="service-notes"
                    rows={2}
                    value={bookingForm.notes}
                    onChange={(e) =>
                      handleBookingFieldChange('notes', e.target.value)
                    }
                    placeholder="Describe vehicle model or repair issue..."
                    className={`${MODAL_INPUT_CLASS} px-3 resize-none`}
                  />
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-100">
                  <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Free inspection quote &bull; Verified mechanics</span>
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingModalOpen(false)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#F2C000] text-xs font-extrabold text-[#0B1B3A] shadow-[0_6px_16px_rgba(255,204,0,0.32)] transition cursor-pointer"
                    >
                      <span>Submit Request</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[2.3]" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
