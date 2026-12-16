import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Headphones,
  HelpCircle,
  LayoutGrid,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Send,
  Settings,
  User,
  X,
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        } ${className}`}
    >
      {children}
    </div>
  );
}

const SERVICE_OPTIONS = [
  'Buy Genuine Spare Parts',
  'Sell / Scrap Spare Parts',
  'Purchase Used / Commercial Vehicle',
  'Mechanic & Diagnostics Support',
  'Order Tracking & Delivery',
  'Dealer Partnership / Other',
];

const FAQS = [
  {
    q: 'How to sell my spare parts?',
    a: 'Click "+ Sell" in the top bar or message us using the form above with photos, part condition, and vehicle compatibility. Our verification team reviews listings within 4 hours.',
  },
  {
    q: 'What are the payment options?',
    a: 'We support UPI, NetBanking, major Credit/Debit Cards, and verified escrow settlement for bulk spare-part or dealer orders so both buyers and sellers stay protected.',
  },
  {
    q: 'Do you offer delivery?',
    a: 'Yes! We offer insured doorstep shipping across 100+ cities in India with live tracking, plus same-day local dispatch within Bhubaneswar and nearby industrial hubs.',
  },
  {
    q: 'How to contact support?',
    a: 'Call +91 98765 43210 (Mon–Sat, 9 AM–7 PM), email info@kabadiwala.com, or submit a message above. Live Support responds immediately during business hours.',
  },
];

function InteractiveBhubaneswarMap() {
  const [zoom, setZoom] = useState(1);
  const [satellite, setSatellite] = useState(false);

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)));

  return (
    <div
      className={`relative flex-1 min-h-[340px] sm:min-h-[380px] overflow-hidden select-none ${satellite ? 'bg-[#1D2D3E]' : 'bg-[#DCEAF5]'
        }`}
    >
      {/* Zoomable Map Canvas */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 640 420"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-label="Map of Bhubaneswar showing Kabadiwala.com office location"
        >
          {/* Base Map Land */}
          <rect
            width="640"
            height="420"
            fill={satellite ? '#223548' : '#E9EFF2'}
          />

          {/* Green Parks & Stadium Zones */}
          <path
            d="M110 75 L235 60 L265 155 L145 180 Z"
            fill={satellite ? '#244A3C' : '#CBE9D0'}
          />
          <path
            d="M420 40 L570 30 L595 150 L450 170 Z"
            fill={satellite ? '#214438' : '#D5EED8'}
          />
          <path
            d="M50 245 L175 230 L215 360 L70 375 Z"
            fill={satellite ? '#244A3C' : '#D6EEDB'}
          />
          <path
            d="M450 250 L615 235 L625 385 L470 390 Z"
            fill={satellite ? '#214438' : '#CEEBD3'}
          />

          {/* Minor Street Grid */}
          <g
            stroke={satellite ? '#354F69' : '#FFFFFF'}
            strokeWidth="2.5"
            fill="none"
            opacity="0.9"
          >
            <path d="M0 110 L640 85" />
            <path d="M0 195 L640 165" />
            <path d="M0 285 L640 265" />
            <path d="M0 365 L640 345" />
            <path d="M120 0 L155 420" />
            <path d="M235 0 L265 420" />
            <path d="M495 0 L460 420" />
            <path d="M575 0 L545 420" />
          </g>

          {/* Diagonal Major Arteriess */}
          <path
            d="M40 420 L310 190 L640 35"
            stroke={satellite ? '#436280' : '#FFFFFF'}
            strokeWidth="7"
            fill="none"
          />
          <path
            d="M90 35 L335 205 L615 385"
            stroke={satellite ? '#436280' : '#FFFFFF'}
            strokeWidth="6.5"
            fill="none"
          />

          {/* Main Highway NH-16 */}
          <path
            d="M270 0 C315 120 355 245 385 420"
            stroke="#F4C44E"
            strokeWidth="8.5"
            fill="none"
          />
          <path
            d="M270 0 C315 120 355 245 385 420"
            stroke="#FFE38E"
            strokeWidth="3.5"
            fill="none"
          />

          {/* Kalinga Stadium Pin Accent */}
          <circle cx="242" cy="142" r="5" fill="#16A34A" />
          <text
            x="234"
            y="147"
            textAnchor="end"
            fontSize="11"
            fontWeight="600"
            fill={satellite ? '#A7F3D0' : '#1E7E45'}
          >
            Kalinga Stadium
          </text>

          {/* District / City Labels */}
          <text
            x="300"
            y="286"
            textAnchor="middle"
            fontSize="17"
            fontWeight="700"
            fill={satellite ? '#E2E8F0' : '#1E293B'}
            opacity="0.92"
          >
            Bhubaneswar
          </text>
          <text
            x="165"
            y="245"
            fontSize="10"
            fontWeight="600"
            fill={satellite ? '#94A3B8' : '#64748B'}
          >
            UNIT-9
          </text>
          <text
            x="445"
            y="112"
            fontSize="10"
            fontWeight="600"
            fill={satellite ? '#94A3B8' : '#64748B'}
          >
            SAHID NAGAR
          </text>

          {/* Highway 316 Badge */}
          <rect x="442" y="256" width="24" height="15" rx="3" fill="#FBBF24" />
          <text
            x="454"
            y="267"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#1E293B"
          >
            316
          </text>
        </svg>

        {/* Office Marker Pin */}
        <div className="absolute left-[54%] top-[47%] -translate-x-1/2 -translate-y-full flex items-center gap-1.5 pointer-events-none">
          <div className="relative drop-shadow-md">
            <svg viewBox="0 0 32 42" className="w-8 h-10">
              <path
                d="M16 0C7.16 0 0 7.16 0 16c0 11.4 16 26 16 26s16-14.6 16-26C32 7.16 24.84 0 16 0z"
                fill="#EA4335"
              />
              <circle cx="16" cy="15.5" r="5.5" fill="#7F1D1D" />
            </svg>
          </div>
          <span
            className={`px-2 py-0.5 rounded-md text-xs font-extrabold shadow-sm ${satellite
              ? 'bg-[#0B1E42]/90 text-white'
              : 'bg-white/95 text-[#D93025]'
              }`}
          >
            Kabadiwala.com
          </span>
        </div>
      </div>

      {/* Floating Top-Left Office Info Box */}
      <div className="absolute top-3.5 left-3.5 z-10 bg-white rounded-xl shadow-md border border-slate-200/80 px-3.5 py-2.5 max-w-[205px]">
        <div className="text-xs font-extrabold text-[#0B1B3A]">
          Kabadiwala.com
        </div>
        <div className="text-[11px] text-slate-600 mt-0.5">
          123 Auto Market, Bhubaneswar, Odisha
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Bhubaneswar,Odisha"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-1.5 text-[11px] font-semibold text-[#1A73E8] hover:underline"
        >
          View larger map
        </a>
      </div>

      {/* Bottom-Left Layers Thumbnail */}
      <button
        type="button"
        onClick={() => setSatellite((s) => !s)}
        title={satellite ? 'Switch to Map View' : 'Switch to Satellite View'}
        aria-label={satellite ? 'Switch to Map View' : 'Switch to Satellite View'}
        className="absolute bottom-6 left-3.5 z-10 w-10 h-10 rounded-lg border-2 border-white shadow-md overflow-hidden cursor-pointer hover:scale-105 transition"
      >
        <div
          className={`w-full h-full flex items-end justify-center pb-0.5 text-[8px] font-bold ${satellite
            ? 'bg-[#E9EFF2] text-slate-800'
            : 'bg-gradient-to-br from-[#23433A] via-[#1B2F44] to-[#2C543E] text-white'
            }`}
        >
          {satellite ? 'Map' : 'Sat'}
        </div>
      </button>

      {/* Bottom-Right Zoom Controls */}
      <div className="absolute bottom-6 right-3.5 z-10 flex flex-col bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 border-b border-slate-200 cursor-pointer transition"
        >
          <Plus className="w-4 h-4 stroke-[2.4]" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer transition"
        >
          <Minus className="w-4 h-4 stroke-[2.4]" />
        </button>
      </div>

      {/* Bottom Center Google attribution style & Footer strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between px-3 py-1 bg-white/75 backdrop-blur-[2px] text-[10px] text-slate-600">
        <span className="font-bold tracking-tight text-slate-700">
          Map Preview &bull; {Math.round(zoom * 100)}%
        </span>
        <div className="flex items-center gap-2">
          <span>Map data &copy;2026</span>
          <a href="#terms" className="hover:underline">
            Terms
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Contact({ user, onLogout }) {
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [liveChatOpen, setLiveChatOpen] = useState(false);

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => nameInputRef.current?.focus(), 350);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }
    setErrorMsg('');
    setSubmitted({
      name: formData.name.trim(),
      email: formData.email.trim(),
      service: formData.service || 'General Support',
      ticket: `KB-${Math.floor(100000 + Math.random() * 900000)}`,
    });
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9] text-slate-900">
      <Header user={user} onLogout={onLogout} activePage="Contact" />

      <main className="flex-1 w-full">
        {/* 1. Diagonal Hero Banner */}
        <section className="relative w-full bg-[#071D48] text-white overflow-hidden">
          {/* Desktop Garage + SUV & Spare Parts Backdrop */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-[64%] pointer-events-none">
            <img
              src="/hero-banner-v2.png"
              alt="Car and genuine auto spare parts showcase"
              className="w-full h-full object-cover object-right animate-hero-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071D48] via-[#071D48]/55 to-transparent" />
            {/* Gold diagonal accent bar on right */}
            <div
              aria-hidden="true"
              className="absolute -right-8 inset-y-0 w-10 bg-gradient-to-b from-[#FFCC00] to-[#E5A800] opacity-90"
              style={{ transform: 'skewX(-24deg)' }}
            />
          </div>

          {/* Left Navy Diagonal Foreground */}
          <div className="relative z-10 w-full md:w-[52%] px-5 sm:px-8 lg:px-12 py-9 sm:py-12 lg:py-14">
            <div className="max-w-lg animate-fade-slide-up">
              <span className="inline-block bg-[#FFCC00] text-[#0B1B3A] font-extrabold text-xs px-4 py-1 rounded-full tracking-wide shadow-xs mb-3.5">
                Get in Touch
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.06] tracking-tight">
                Contact <span className="text-[#FFCC00]">Us</span>
              </h1>
              <p className="mt-2.5 text-base sm:text-xl font-bold text-white leading-snug">
                We are here to help you!
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                Have any questions, need support or want to sell spare parts?
                Feel free to reach out to us.
              </p>
              <button
                type="button"
                onClick={scrollToForm}
                className="mt-5 inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md shadow-amber-500/20 transition hover:scale-[1.03] cursor-pointer"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Mobile Hero Image Preview */}
          <div className="md:hidden relative w-full h-48 bg-[#051536] border-t border-white/10 overflow-hidden">
            <img
              src="/hero-banner.png"
              alt="Car and auto spare parts"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#071D48]/80 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* Page Body Container */}
        <div className="w-full px-4 sm:px-8 lg:px-12 pb-10 space-y-6 sm:space-y-8">
          {/* 2. Four Quick Contact Info Cards */}
          <section className="relative z-20 -mt-4 sm:-mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="tel:+919876543210"
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 py-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:shadow-md hover:border-[#0F49BD]/35 transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#0A2558] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Phone className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-[#0B1B3A]">Call Us</h2>
                <p className="text-sm font-bold text-[#0F49BD] truncate">
                  +91 98765 43210
                </p>
                <p className="text-[11px] text-slate-500">
                  Mon - Sat, 9 AM - 7 PM
                </p>
              </div>
            </a>

            <a
              href="mailto:info@kabadiwala.com"
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 py-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:shadow-md hover:border-[#0F49BD]/35 transition"
            >
              <div className="w-12 h-12 rounded-full bg-[#0A2558] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Mail className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-[#0B1B3A]">Email Us</h2>
                <p className="text-sm font-bold text-[#0F49BD] truncate">
                  info@kabadiwala.com
                </p>
                <p className="text-[11px] text-slate-500">We reply within 24 hrs</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 py-4 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#0A2558] text-white flex items-center justify-center shrink-0 shadow-xs">
                <MapPin className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-[#0B1B3A]">
                  Visit Our Office
                </h2>
                <p className="text-xs font-semibold text-slate-700 leading-snug">
                  123 Auto Market, Bhubaneswar
                </p>
                <p className="text-[11px] text-slate-500">Odisha - 751001</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLiveChatOpen(true)}
              className="text-left bg-white rounded-2xl border border-slate-200/80 shadow-sm px-4 py-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-400/50 transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-[#0A2558] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Headphones className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-[#0B1B3A]">
                  Live Support
                </h2>
                <p className="text-xs font-medium text-slate-600">
                  Chat with us online
                </p>
                <p className="text-[11px] font-bold text-emerald-600 flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online Now</span>
                </p>
              </div>
            </button>
          </section>

          {/* 3. Main Two-Column Section: Send Us a Message & Our Location */}
          <RevealOnScroll>
            <section
              id="contact-form"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left Column: Contact Form Card */}
              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-[#071D48] via-[#0B2D6A] to-[#0E367C] text-white px-5 sm:px-6 py-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#FFCC00] shrink-0">
                    <Send className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Fill out the form and we will get back to you shortly.
                    </p>
                  </div>
                </div>

                <div className="relative flex-1 p-5 sm:p-6">
                  {/* Subtle decorative watermark gear */}
                  <Settings
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -right-4 w-28 h-28 text-slate-100 stroke-[1.4]"
                  />

                  {submitted ? (
                    <div className="relative z-10 h-full min-h-[280px] flex flex-col items-center justify-center text-center px-4 py-6 bg-[#F4F8FE] border border-[#0F49BD]/20 rounded-2xl">
                      <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                        <CheckCircle2 className="w-8 h-8 stroke-[2.2]" />
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0B1B3A]">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 max-w-sm">
                        Thank you, <span className="font-bold">{submitted.name}</span>. Our support team has received your{' '}
                        <span className="font-semibold text-[#0F49BD]">
                          {submitted.service}
                        </span>{' '}
                        request and will email <span className="font-medium">{submitted.email}</span> shortly.
                      </p>
                      <div className="mt-3 inline-block bg-white border border-slate-200 rounded-full px-3.5 py-1 text-xs font-bold text-[#0B1B3A]">
                        Ticket ID: {submitted.ticket}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmitted(null)}
                        className="mt-5 inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm transition cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="relative z-10 space-y-4"
                    >
                      {errorMsg && (
                        <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-3.5 py-2.5">
                          {errorMsg}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {/* Your Name */}
                        <label className="relative block">
                          <span className="sr-only">Your Name</span>
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            ref={nameInputRef}
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your Name *"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F49BD] focus:ring-2 focus:ring-[#0F49BD]/15 transition"
                          />
                        </label>

                        {/* Your Email */}
                        <label className="relative block">
                          <span className="sr-only">Your Email</span>
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Your Email *"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F49BD] focus:ring-2 focus:ring-[#0F49BD]/15 transition"
                          />
                        </label>

                        {/* Phone Number */}
                        <label className="relative block">
                          <span className="sr-only">Phone Number</span>
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0F49BD] focus:ring-2 focus:ring-[#0F49BD]/15 transition"
                          />
                        </label>

                        {/* Select Service */}
                        <label className="relative block">
                          <span className="sr-only">Select Service</span>
                          <LayoutGrid className="w-4 h-4 text-[#0B2B6B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 appearance-none focus:outline-none focus:border-[#0F49BD] focus:ring-2 focus:ring-[#0F49BD]/15 transition cursor-pointer"
                          >
                            <option value="">Select Service</option>
                            {SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </label>
                      </div>

                      {/* Message Textarea */}
                      <label className="relative block">
                        <span className="sr-only">Your Message</span>
                        <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                        <textarea
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="Your Message *"
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 resize-y min-h-[112px] focus:outline-none focus:border-[#0F49BD] focus:ring-2 focus:ring-[#0F49BD]/15 transition"
                        />
                      </label>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFCC00] to-[#F7B900] hover:from-[#F5C200] hover:to-[#EAA900] text-[#0B1B3A] font-extrabold text-sm py-3 rounded-full shadow-md shadow-amber-500/20 transition hover:scale-[1.01] cursor-pointer"
                      >
                        <Send className="w-4 h-4 stroke-[2.4]" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: Our Location Map Card */}
              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-gradient-to-r from-[#071D48] via-[#0B2D6A] to-[#0E367C] text-white px-5 sm:px-6 py-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#FFCC00] shrink-0">
                    <MapPin className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                      Our Location
                    </h2>
                    <p className="text-xs text-slate-200 mt-0.5">
                      Find us on the map
                    </p>
                  </div>
                </div>

                <InteractiveBhubaneswarMap />
              </div>
            </section>
          </RevealOnScroll>

          {/* 4. Frequently Asked Questions */}
          <RevealOnScroll delay={70}>
            <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-4 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-[#FFCC00] text-[#0B1B3A] flex items-center justify-center shrink-0 shadow-xs">
                    <HelpCircle className="w-6 h-6 stroke-[2.4]" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1B3A]">
                      Frequently Asked Questions
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Quick answers to common questions
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={item.q}
                        className={`rounded-xl border transition ${isOpen
                          ? 'bg-[#F4F8FE] border-[#0F49BD]/40 shadow-xs'
                          : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
                          }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
                        >
                          <span className="text-xs sm:text-[13px] font-bold text-[#0B1B3A]">
                            {item.q}
                          </span>
                          <span className="w-6 h-6 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-[#0B2B6B] shrink-0">
                            {isOpen ? (
                              <Minus className="w-3.5 h-3.5 stroke-[2.4]" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 stroke-[2.4]" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-3 text-xs text-slate-600 leading-relaxed border-t border-slate-200/60 pt-2">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </RevealOnScroll>

          {/* 5. Let's Stay Connected CTA Banner */}
          <RevealOnScroll delay={110}>
            <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#071C42] via-[#0C2F70] to-[#081D45] text-white shadow-md px-5 py-6 sm:px-8 sm:py-7">
              <img
                src="/cat-cars.jpg"
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute left-0 top-0 h-full w-64 object-cover opacity-20 pointer-events-none [mask-image:linear-gradient(90deg,black,transparent)]"
              />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
                <div className="md:pl-16 lg:pl-24">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    Let&apos;s Stay{' '}
                    <span className="text-[#FFCC00]">Connected</span>
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200">
                    Follow us for the latest updates, offers and more.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <a
                      href="#facebook"
                      aria-label="Facebook"
                      className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-xs hover:scale-105 transition"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                      </svg>
                    </a>
                    <a
                      href="#youtube"
                      aria-label="YouTube"
                      className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-xs hover:scale-105 transition"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                      </svg>
                    </a>
                    <a
                      href="#whatsapp"
                      aria-label="WhatsApp"
                      className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs hover:scale-105 transition"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2 22l4.98-1.53A9.94 9.94 0 1 0 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.96 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.73-.17 1.41z" />
                      </svg>
                    </a>
                    <a
                      href="#telegram"
                      aria-label="Telegram"
                      className="w-9 h-9 rounded-full bg-[#229ED9] text-white flex items-center justify-center shadow-xs hover:scale-105 transition"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                      </svg>
                    </a>
                  </div>

                  <a
                    href="#follow-us"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToForm();
                    }}
                    className="inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition hover:scale-[1.03]"
                  >
                    <span>Follow Us</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </a>
                </div>
              </div>
            </section>
          </RevealOnScroll>
        </div>
      </main>

      {/* Live Support Quick Drawer */}
      {liveChatOpen && (
        <div
          role="dialog"
          aria-label="Live Support"
          className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        >
          <div className="bg-[#0A2558] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-bold">Kabadiwala Live Support</span>
            </div>
            <button
              type="button"
              onClick={() => setLiveChatOpen(false)}
              aria-label="Close live support"
              className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 space-y-3 text-xs text-slate-600">
            <p className="bg-[#F0F5FC] rounded-xl p-3 text-[#0B1B3A] font-medium">
              Hi! Our auto spare parts specialist team is online (Mon–Sat, 9 AM–7 PM). Call <span className="font-bold">+91 98765 43210</span> or jump to the message form for instant help.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="tel:+919876543210"
                className="flex-1 text-center py-2 rounded-full border border-[#0F49BD] text-[#0F49BD] font-bold hover:bg-[#F0F5FC] transition"
              >
                Call Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setLiveChatOpen(false);
                  scrollToForm();
                }}
                className="flex-1 py-2 rounded-full bg-[#FFCC00] text-[#0B1B3A] font-bold hover:bg-[#F2C000] transition cursor-pointer"
              >
                Open Form
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
