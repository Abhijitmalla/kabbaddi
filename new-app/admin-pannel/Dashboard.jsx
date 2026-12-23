import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  ArrowRight,
  BarChart3,
  Bell,
  Car,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  IndianRupee,
  LayoutGrid,
  LogOut,
  Mail,
  Megaphone,
  Menu,
  PieChart,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import AdminLogin from './Login';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'customers', label: 'Customer Management', icon: Users },
  { id: 'vehicles', label: 'Vehicle Management', icon: Car },
  { id: 'spare-parts', label: 'Spare Parts Management', icon: Settings },
  { id: 'buy-parts', label: 'Buy Parts Management', icon: ShoppingCart },
  { id: 'sell-parts', label: 'Sell Parts Management', icon: Tag },
  { id: 'services', label: 'Service Management', icon: Wrench },
  { id: 'orders', label: 'Order Management', icon: ClipboardList },
  { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const SALES_SERIES_BY_RANGE = {
  'Last 30 Days': [
    { label: 'Dec 1', value: 1180 },
    { label: 'Dec 4', value: 1950 },
    { label: 'Dec 7', value: 2580 },
    { label: 'Dec 14', value: 1900 },
    { label: 'Dec 18', value: 2850 },
    { label: 'Dec 21', value: 3820 },
    { label: 'Dec 28', value: 3250 },
  ],
  'Last 7 Days': [
    { label: 'Dec 22', value: 2150 },
    { label: 'Dec 23', value: 2680 },
    { label: 'Dec 24', value: 2420 },
    { label: 'Dec 25', value: 3100 },
    { label: 'Dec 26', value: 3560 },
    { label: 'Dec 27', value: 3410 },
    { label: 'Dec 28', value: 3890 },
  ],
  'Last 90 Days': [
    { label: 'Oct 1', value: 1450 },
    { label: 'Oct 15', value: 2240 },
    { label: 'Nov 1', value: 2050 },
    { label: 'Nov 15', value: 3120 },
    { label: 'Dec 1', value: 2790 },
    { label: 'Dec 15', value: 3640 },
    { label: 'Dec 28', value: 3920 },
  ],
};

const ORDER_BREAKDOWN = [
  { label: 'Buy Parts', percent: 40, color: '#1D6FE8', dotClass: 'bg-[#1D6FE8]' },
  { label: 'Sell Parts', percent: 35, color: '#FACC15', dotClass: 'bg-[#FACC15]' },
  { label: 'Service', percent: 25, color: '#10B981', dotClass: 'bg-[#10B981]' },
];

const INITIAL_ORDERS = [
  {
    id: 1,
    customer: 'Rohit Kumar',
    type: 'Buy Parts',
    amount: '₹ 12,500',
    status: 'Pending',
    date: '23 Dec, 2026',
  },
  {
    id: 2,
    customer: 'Sneha Das',
    type: 'Sell Parts',
    amount: '₹ 8,200',
    status: 'Delivered',
    date: '23 Dec, 2026',
  },
  {
    id: 3,
    customer: 'Amit Sharma',
    type: 'Service',
    amount: '₹ 3,500',
    status: 'Processing',
    date: '22 Dec, 2026',
  },
  {
    id: 4,
    customer: 'Priya Patel',
    type: 'Buy Parts',
    amount: '₹ 15,000',
    status: 'Delivered',
    date: '22 Dec, 2026',
  },
  {
    id: 5,
    customer: 'Suresh Nayak',
    type: 'Sell Parts',
    amount: '₹ 6,800',
    status: 'Pending',
    date: '21 Dec, 2026',
  },
];

const INITIAL_CUSTOMERS = [
  {
    id: 1,
    name: 'Rohit Kumar',
    phone: '9876543210',
    location: 'Bhubaneswar',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Sneha Das',
    phone: '8765432109',
    location: 'Cuttack',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Amit Sharma',
    phone: '7654321098',
    location: 'Puri',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Priya Patel',
    phone: '6543210987',
    location: 'Baleswar',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Suresh Nayak',
    phone: '9432109876',
    location: 'Angul',
    status: 'Active',
  },
];

const STATUS_BADGE_MAP = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Processing: 'bg-sky-50 text-sky-700 border-sky-200',
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'New spare parts order #245',
    time: '5 mins ago',
  },
  {
    id: 2,
    title: 'Service request assigned in Bhubaneswar',
    time: '24 mins ago',
  },
];

function BrandLogo({ compact = false }) {
  return (
    <a href="/" className="flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-6 h-6' : 'w-8 h-8'}
        aria-hidden="true"
      >
        <path
          d="M17.2 3.2L18.1 6.3C19.3 6.1 20.7 6.1 21.9 6.3L22.8 3.2L26.2 4.1L25.9 7.3C27 7.8 28.1 8.4 29 9.2L31.7 7.4L34.2 9.9L32.4 12.6C33.2 13.5 33.8 14.6 34.3 15.7L37.5 15.4L38.4 18.8L35.3 19.7C35.5 20.9 35.5 22.3 35.3 23.5L38.4 24.4L37.5 27.8L34.3 27.5C33.8 28.6 33.2 29.7 32.4 30.6L34.2 33.3L31.7 35.8L29 34C28.1 34.8 27 35.4 25.9 35.9L26.2 39.1L22.8 40L21.9 36.9C20.7 37.1 19.3 37.1 18.1 36.9L17.2 40L13.8 39.1L14.1 35.9C13 35.4 11.9 34.8 11 34L8.3 35.8L5.8 33.3L7.6 30.6C6.8 29.7 6.2 28.6 5.7 27.5L2.5 27.8L1.6 24.4L4.7 23.5C4.5 22.3 4.5 20.9 4.7 19.7L1.6 18.8L2.5 15.4L5.7 15.7C6.2 14.6 6.8 13.5 7.6 12.6L5.8 9.9L8.3 7.4L11 9.2C11.9 8.4 13 7.8 14.1 7.3L13.8 4.1L17.2 3.2Z"
          fill="#FFCC00"
        />
        <circle cx="20" cy="21.6" r="10.2" fill="#071738" />
        <circle cx="20" cy="21.6" r="7.5" stroke="#FFCC00" strokeWidth="1.6" />
        <circle cx="20" cy="21.6" r="2.6" fill="#FFCC00" />
      </svg>
      <div className="leading-tight">
        <div
          className={`${
            compact ? 'text-sm' : 'text-[17px]'
          } font-bold tracking-tight`}
        >
          <span className="text-white">Kabadiwala</span>
          <span className="text-[#FFCC00]">.com</span>
        </div>
        {!compact && (
          <p className="text-[10px] text-slate-300 tracking-wide">
            Buy &bull; Sell &bull; Purchase &bull; Service
          </p>
        )}
      </div>
    </a>
  );
}

function Sparkline({ color, points }) {
  const id = `spark-${color.replace('#', '')}`;
  const pathD = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`)
    .join(' ');
  const areaD = `${pathD} L 86 34 L 0 34 Z`;

  return (
    <svg
      viewBox="0 0 86 34"
      className="w-20 h-9 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${id})`} />
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatusPill({ status }) {
  const classes =
    STATUS_BADGE_MAP[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${classes}`}
    >
      {status}
    </span>
  );
}

function SalesOverviewChart({ series }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 620;
  const height = 210;
  const padLeft = 40;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const maxY = 4000;

  const coords = series.map((item, idx) => {
    const x =
      padLeft + (idx / Math.max(series.length - 1, 1)) * innerW;
    const y = padTop + innerH - (item.value / maxY) * innerH;
    return { ...item, x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
    padTop + innerH
  } L ${coords[0].x} ${padTop + innerH} Z`;

  const yTicks = [0, 1000, 2000, 3000, 4000];
  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-52 sm:h-56 overflow-visible"
        role="img"
        aria-label="Sales Overview line chart"
      >
        <defs>
          <linearGradient id="salesAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines + Y labels */}
        {yTicks.map((tick) => {
          const y = padTop + innerH - (tick / maxY) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-500 text-[11px] font-medium"
              >
                {tick / 1000}k
              </text>
            </g>
          );
        })}

        {/* Vertical subtle gridlines */}
        {coords.map((pt) => (
          <line
            key={`v-${pt.label}`}
            x1={pt.x}
            y1={padTop}
            x2={pt.x}
            y2={padTop + innerH}
            stroke="#F1F5F9"
            strokeWidth="1"
          />
        ))}

        {/* Area & Line */}
        <path d={areaPath} fill="url(#salesAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#FACC15"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data nodes & X labels */}
        {coords.map((pt, idx) => {
          const showLabel =
            idx === 0 || idx === 2 || idx === 3 || idx === 5 || idx === coords.length - 1;
          const isHovered = hoveredIdx === idx;
          return (
            <g key={pt.label}>
              {showLabel && (
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-slate-600 text-[11px] font-semibold"
                >
                  {pt.label}
                </text>
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 9 : 6.5}
                fill="#FACC15"
                fillOpacity="0.25"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 5 : 4}
                fill="#FACC15"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            </g>
          );
        })}

        {/* Hover Tooltip */}
        {activePoint && (
          <g
            transform={`translate(${Math.min(
              Math.max(activePoint.x - 42, padLeft),
              width - 96
            )}, ${Math.max(activePoint.y - 40, 2)})`}
            className="pointer-events-none"
          >
            <rect
              width="84"
              height="28"
              rx="8"
              fill="#07183B"
            />
            <text
              x="42"
              y="18"
              textAnchor="middle"
              className="fill-white text-[11px] font-bold"
            >
              {activePoint.label}: ₹{activePoint.value}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function OrderBreakdownDonut({ totalOrders }) {
  const [hoveredSegment, setHoveredSegment] = useState(null);
  const radius = 58;
  const strokeWidth = 22;
  const circumference = 2 * Math.PI * radius;

  const segments = useMemo(() => {
    return ORDER_BREAKDOWN.reduce((acc, item) => {
      const prevOffset =
        acc.length === 0
          ? 0
          : acc[acc.length - 1].offset + acc[acc.length - 1].dash;
      const dash = (item.percent / 100) * circumference;
      acc.push({
        ...item,
        dash,
        offset: prevOffset,
      });
      return acc;
    }, []);
  }, [circumference]);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-around gap-5 py-2">
      <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
          />
          {segments.map((seg) => {
            const isHovered = hoveredSegment === seg.label;
            return (
              <circle
                key={seg.label}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${seg.dash} ${circumference}`}
                strokeDashoffset={-seg.offset}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredSegment(seg.label)}
                onMouseLeave={() => setHoveredSegment(null)}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-2xl font-extrabold text-[#0B1E42] leading-none">
            {totalOrders}
          </span>
          <span className="text-xs font-medium text-slate-500 mt-1">
            Orders
          </span>
        </div>
      </div>

      <div className="w-full max-w-[200px] space-y-3">
        {ORDER_BREAKDOWN.map((item) => {
          const isHovered = hoveredSegment === item.label;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredSegment(item.label)}
              onMouseLeave={() => setHoveredSegment(null)}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg transition cursor-default ${
                isHovered ? 'bg-slate-100' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-3 h-3 rounded-full shrink-0 ${item.dotClass}`}
                />
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  {item.label}
                </span>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#0B1E42]">
                {item.percent}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const ADMIN_ME_URL = 'http://localhost:5000/api/admin-auth/me';

function getStoredAdmin() {
  const rawAdmin =
    localStorage.getItem('adminUser') || sessionStorage.getItem('adminUser');
  if (!rawAdmin) return null;
  try {
    return JSON.parse(rawAdmin);
  } catch {
    return null;
  }
}

export default function AdminDashboard({ onLogout }) {
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [adminProfile, setAdminProfile] = useState(() => getStoredAdmin());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [salesRange, setSalesRange] = useState('Last 30 Days');
  const orders = INITIAL_ORDERS;
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickModal, setQuickModal] = useState(null); // 'customer' | 'vehicle' | 'notification' | null
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formNote, setFormNote] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const token =
      localStorage.getItem('adminToken') || sessionStorage.getItem('adminToken');
    if (!token || isLoggedOut) return;

    let cancelled = false;
    axios
      .get(ADMIN_ME_URL, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      })
      .then(({ data }) => {
        if (!cancelled && data?.success && data?.admin) {
          setAdminProfile(data.admin);
        }
      })
      .catch((err) => {
        if (
          !cancelled &&
          err.response &&
          (err.response.status === 401 || err.response.status === 403)
        ) {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
          sessionStorage.removeItem('adminToken');
          sessionStorage.removeItem('adminUser');
          setAdminProfile(null);
          setIsLoggedOut(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isLoggedOut]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 3000);
  };

  const kpiCards = [
    {
      title: 'Total Orders',
      value: 240 + orders.length,
      growth: '↑ +12%',
      icon: ShoppingCart,
      iconBg: 'bg-blue-50 text-[#2563EB]',
      sparkColor: '#3B82F6',
      points: [
        [2, 26],
        [18, 22],
        [34, 24],
        [52, 14],
        [68, 17],
        [84, 7],
      ],
    },
    {
      title: 'Total Customers',
      value: (1225 + customers.length).toLocaleString('en-IN'),
      growth: '↑ +8%',
      icon: Users,
      iconBg: 'bg-emerald-50 text-emerald-600',
      sparkColor: '#10B981',
      points: [
        [2, 27],
        [18, 25],
        [34, 19],
        [52, 21],
        [68, 11],
        [84, 9],
      ],
    },
    {
      title: 'Total Vehicles',
      value: '89',
      growth: '↑ +5%',
      icon: Car,
      iconBg: 'bg-amber-50 text-amber-500',
      sparkColor: '#F59E0B',
      points: [
        [2, 26],
        [18, 21],
        [34, 24],
        [52, 13],
        [68, 18],
        [84, 9],
      ],
    },
    {
      title: 'Total Sales',
      value: '₹ 4,85,000',
      growth: '↑ +15%',
      icon: IndianRupee,
      iconBg: 'bg-purple-50 text-purple-600',
      sparkColor: '#8B5CF6',
      points: [
        [2, 27],
        [18, 23],
        [34, 22],
        [52, 16],
        [68, 11],
        [84, 6],
      ],
    },
  ];

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (quickModal === 'customer') {
      if (!formName.trim() || !formPhone.trim()) return;
      setCustomers((prev) => [
        {
          id: prev.length + 1,
          name: formName.trim(),
          phone: formPhone.trim(),
          location: formLocation.trim() || 'Bhubaneswar',
          status: 'Active',
        },
        ...prev,
      ]);
      showToast(`Customer "${formName.trim()}" added.`);
    } else if (quickModal === 'vehicle') {
      if (!formName.trim()) return;
      showToast(`Vehicle "${formName.trim()}" queued for catalog.`);
    } else if (quickModal === 'notification') {
      if (!formNote.trim()) return;
      setNotifications((prev) => [
        { id: Date.now(), title: formNote.trim(), time: 'Just now' },
        ...prev,
      ]);
      showToast('Broadcast notification sent.');
    }
    setFormName('');
    setFormPhone('');
    setFormLocation('');
    setFormNote('');
    setQuickModal(null);
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminUser');
    setAdminMenuOpen(false);
    setMobileDrawerOpen(false);
    setAdminProfile(null);
    if (onLogout) {
      onLogout();
    } else {
      setIsLoggedOut(true);
    }
  };

  if (isLoggedOut) {
    return (
      <AdminLogin
        onAuthSuccess={(data) => {
          setAdminProfile(data?.admin || data?.user || getStoredAdmin());
          setIsLoggedOut(false);
          setActiveNav('dashboard');
        }}
      />
    );
  }

  const adminName = adminProfile?.full_name || adminProfile?.fullName || 'Admin';
  const adminInitial = adminName.charAt(0).toUpperCase() || 'A';
  const adminRoleLabel =
    adminProfile?.role === 'staff_admin' ? 'Staff Admin' : 'Super Admin';

  const activeNavObj =
    SIDEBAR_ITEMS.find((item) => item.id === activeNav) || SIDEBAR_ITEMS[0];

  const filteredOrders = orders.filter(
    (ord) =>
      ord.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.phone.includes(searchQuery)
  );

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand Top */}
        <div className="px-4 h-16 flex items-center justify-between border-b border-white/10">
          <BrandLogo compact={sidebarCollapsed && !isMobile} />
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close sidebar"
              className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Profile Pill */}
        {(!sidebarCollapsed || isMobile) && (
          <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-slate-100 text-[#0B1E42] font-extrabold text-lg flex items-center justify-center shrink-0 shadow-xs">
              {adminInitial}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white leading-tight truncate">
                {adminName}
              </p>
              <button
                type="button"
                onClick={() => setActiveNav('settings')}
                className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-[#FFCC00] mt-0.5 cursor-pointer"
              >
                <span>{adminRoleLabel}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* Sidebar Links */}
        <nav className="px-3 py-3 space-y-1" aria-label="Admin navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const IconComp = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                onClick={() => {
                  setActiveNav(item.id);
                  if (isMobile) setMobileDrawerOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFCC00] text-[#0B1B3A] font-bold shadow-sm'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                } ${sidebarCollapsed && !isMobile ? 'justify-center px-2' : ''}`}
              >
                <IconComp className="w-4 h-4 shrink-0 stroke-[2]" />
                {(!sidebarCollapsed || isMobile) && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-white/10">
            <button
              type="button"
              onClick={handleLogoutClick}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:bg-red-500/15 hover:text-red-300 transition cursor-pointer ${
                sidebarCollapsed && !isMobile ? 'justify-center px-2' : ''
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {(!sidebarCollapsed || isMobile) && <span>Logout</span>}
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom Watermark & Copyright */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="px-4 pb-4 pt-3 relative overflow-hidden">
          <svg
            viewBox="0 0 180 70"
            className="w-36 h-14 text-white/8 mb-2 pointer-events-none select-none"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 52h46v8H18zM24 38h32l8-14h18l14 14v14H24zM96 30l30-18 18 12-6 8-14-8-20 12zM136 28l18 16-8 10-14-12z" />
          </svg>
          <BrandLogo compact />
          <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
            &copy; 2026 Kabadiwala.com
            <br />
            All Rights Reserved.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EEF2F7] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-gradient-to-b from-[#07183B] via-[#071738] to-[#040F29] text-white transition-all duration-200 ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[248px]'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] bg-gradient-to-b from-[#07183B] via-[#071738] to-[#040F29] text-white h-full overflow-y-auto">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileDrawerOpen(true);
                } else {
                  setSidebarCollapsed((prev) => !prev);
                }
              }}
              aria-label="Toggle sidebar"
              className="p-2 rounded-lg text-[#0B1E42] hover:bg-slate-100 transition cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            {activeNav !== 'dashboard' && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#0B1E42]">
                  {activeNavObj.label}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNav('dashboard')}
                  className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  (Back to Dashboard)
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotificationsOpen((prev) => !prev);
                  setAdminMenuOpen(false);
                }}
                className="relative p-2 rounded-full text-[#0B1E42] hover:bg-slate-100 transition cursor-pointer"
              >
                <Bell className="w-5 h-5 fill-[#0B1E42]" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-40">
                  <div className="px-4 py-2.5 bg-[#07183B] text-white flex items-center justify-between">
                    <span className="text-xs font-bold">Notifications</span>
                    <button
                      type="button"
                      onClick={() => setNotifications([])}
                      className="text-[11px] text-[#FFCC00] hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-500 text-center">
                        No unread notifications.
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="px-4 py-2.5 hover:bg-slate-50">
                          <p className="text-xs font-semibold text-slate-800">
                            {n.title}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {n.time}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAdminMenuOpen((prev) => !prev);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-[#07183B] text-white text-xs font-bold flex items-center justify-center">
                  {adminInitial}
                </span>
                <span className="text-xs font-bold text-slate-800 max-w-[110px] truncate">
                  {adminName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {adminMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNav('settings');
                      setAdminMenuOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Admin Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      window.location.href = '/';
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    View Storefront
                  </button>
                  <button
                    type="button"
                    onClick={handleLogoutClick}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Toast Feedback */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#07183B] text-white px-4 py-2.5 rounded-xl shadow-xl border border-[#FFCC00]/40 flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-[#FFCC00]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {activeNav === 'dashboard' ? (
            <>
              {/* Hero Welcome Banner */}
              <section className="relative rounded-2xl overflow-hidden bg-[#07183B] text-white min-h-[156px] shadow-md flex items-center">
                <img
                  src="/hero-banner-v3.png"
                  alt="Heavy machinery and spare parts"
                  className="absolute inset-0 w-full h-full object-cover object-right"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07183B] via-[#07183B]/92 via-45% to-[#07183B]/10" />
                <div className="relative z-10 px-6 sm:px-8 py-6 max-w-xl">
                  <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight leading-tight">
                    Welcome Back,
                    <span className="block text-[#FFCC00]">Administrator!</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-200 mt-2">
                    Here&apos;s what&apos;s happening with your business today.
                  </p>
                </div>
              </section>

              {/* KPI Cards Row */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {kpiCards.map((card) => {
                  const CardIcon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs hover:shadow-md transition-shadow flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${card.iconBg}`}
                        >
                          <CardIcon className="w-5 h-5 stroke-[2.2]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500">
                            {card.title}
                          </p>
                          <p className="text-xl sm:text-2xl font-extrabold text-[#0B1E42] leading-tight mt-0.5">
                            {card.value}
                          </p>
                          <p className="text-xs font-bold text-emerald-600 mt-0.5">
                            {card.growth}
                          </p>
                        </div>
                      </div>
                      <Sparkline color={card.sparkColor} points={card.points} />
                    </div>
                  );
                })}
              </section>

              {/* Charts Row */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Sales Overview */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-[#FACC15]" />
                      <h2 className="text-base font-extrabold text-[#0B1E42]">
                        Sales Overview
                      </h2>
                    </div>
                    <select
                      aria-label="Sales range"
                      value={salesRange}
                      onChange={(e) => setSalesRange(e.target.value)}
                      className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#0B1E42] cursor-pointer"
                    >
                      {Object.keys(SALES_SERIES_BY_RANGE).map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                  <SalesOverviewChart
                    series={SALES_SERIES_BY_RANGE[salesRange]}
                  />
                </div>

                {/* Order Breakdown */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between">
                  <div className="flex items-center gap-2 mb-2">
                    <PieChart className="w-5 h-5 text-[#1D6FE8]" />
                    <h2 className="text-base font-extrabold text-[#0B1E42]">
                      Order Breakdown
                    </h2>
                  </div>
                  <OrderBreakdownDonut totalOrders={240 + orders.length} />
                </div>
              </section>

              {/* Tables Row */}
              <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {/* Recent Orders */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-[#FACC15]" />
                      <h2 className="text-base font-extrabold text-[#0B1E42]">
                        Recent Orders
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('orders')}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-slate-200 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 transition cursor-pointer"
                    >
                      <span>View All Orders</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 border-y border-slate-200/70">
                          <th className="py-2.5 px-2.5">#</th>
                          <th className="py-2.5 px-2.5">Customer</th>
                          <th className="py-2.5 px-2.5">Order Type</th>
                          <th className="py-2.5 px-2.5">Amount</th>
                          <th className="py-2.5 px-2.5">Status</th>
                          <th className="py-2.5 px-2.5">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {orders.slice(0, 5).map((order, idx) => (
                          <tr key={order.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-2.5 font-semibold text-slate-500">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold text-slate-800 whitespace-nowrap">
                              {order.customer}
                            </td>
                            <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                              {order.type}
                            </td>
                            <td className="py-2.5 px-2.5 font-bold text-slate-900 whitespace-nowrap">
                              {order.amount}
                            </td>
                            <td className="py-2.5 px-2.5 whitespace-nowrap">
                              <StatusPill status={order.status} />
                            </td>
                            <td className="py-2.5 px-2.5 text-slate-500 whitespace-nowrap">
                              {order.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent Customers */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#FACC15]" />
                      <h2 className="text-base font-extrabold text-[#0B1E42]">
                        Recent Customers
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('customers')}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-slate-200 text-xs font-semibold text-[#1D4ED8] hover:bg-blue-50 transition cursor-pointer"
                    >
                      <span>View All Customers</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 border-y border-slate-200/70">
                          <th className="py-2.5 px-2.5">#</th>
                          <th className="py-2.5 px-2.5">Name</th>
                          <th className="py-2.5 px-2.5">Phone</th>
                          <th className="py-2.5 px-2.5">Location</th>
                          <th className="py-2.5 px-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {customers.slice(0, 5).map((cust, idx) => (
                          <tr key={cust.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-2.5 font-semibold text-slate-500">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold text-slate-800 whitespace-nowrap">
                              {cust.name}
                            </td>
                            <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                              {cust.phone}
                            </td>
                            <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">
                              {cust.location}
                            </td>
                            <td className="py-2.5 px-2.5 whitespace-nowrap">
                              <StatusPill status={cust.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Bottom Quick Actions & Promo Row */}
              <section className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
                {/* Quick Actions */}
                <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <div className="flex items-center gap-2 mb-3.5">
                    <Megaphone className="w-5 h-5 text-[#FACC15]" />
                    <h2 className="text-base font-extrabold text-[#0B1E42]">
                      Quick Actions
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    <button
                      type="button"
                      onClick={() => setQuickModal('customer')}
                      className="flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-blue-50 hover:border-blue-200 transition cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-xs">
                        <Plus className="w-4 h-4 stroke-[2.6]" />
                      </span>
                      <span className="text-xs font-bold text-[#0B1E42]">
                        Add Customer
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setQuickModal('vehicle')}
                      className="flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-emerald-50 hover:border-emerald-200 transition cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Car className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[#0B1E42]">
                        Add Vehicle
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveNav('spare-parts')}
                      className="flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-amber-50 hover:border-amber-200 transition cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                        <Settings className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[#0B1E42]">
                        Manage Parts
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveNav('reports')}
                      className="flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-purple-50 hover:border-purple-200 transition cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                        <FileText className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[#0B1E42]">
                        View Reports
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setQuickModal('notification')}
                      className="col-span-2 sm:col-span-1 flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-xl border border-slate-200/90 bg-slate-50/70 hover:bg-teal-50 hover:border-teal-200 transition cursor-pointer"
                    >
                      <span className="w-9 h-9 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[#0B1E42]">
                        Send Notification
                      </span>
                    </button>
                  </div>
                </div>

                {/* Bottom Right Promo Banner */}
                <div className="xl:col-span-4 relative rounded-2xl overflow-hidden bg-[#07183B] text-white p-5 shadow-md flex flex-col justify-between min-h-[152px]">
                  <img
                    src="/hero-banner-v3.png"
                    alt="Manage business operations"
                    className="absolute inset-0 w-full h-full object-cover object-right"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07183B] via-[#07183B]/92 via-55% to-[#07183B]/15" />

                  <div className="relative z-10">
                    <p className="text-sm sm:text-base font-extrabold text-[#FFCC00]">
                      Grow Your Business
                    </p>
                    <h3 className="text-lg font-extrabold text-white leading-snug mt-0.5">
                      Manage Everything
                      <br />
                      from One Place!
                    </h3>
                  </div>

                  <div className="relative z-10 mt-3">
                    <button
                      type="button"
                      onClick={() => setActiveNav('reports')}
                      className="inline-flex items-center gap-1.5 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-extrabold text-xs px-4 py-2 rounded-full shadow-xs transition cursor-pointer"
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>View Reports</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            </>
          ) : (
            /* Sub-view when user selects Orders, Customers, Reports, etc. from sidebar */
            <section className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#0B1E42]">
                    {activeNavObj.label}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manage and inspect live records across Kabadiwala.com
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter records..."
                      className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B1E42]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveNav('dashboard')}
                    className="px-3.5 py-1.5 rounded-xl bg-[#FFCC00] text-[#0B1B3A] text-xs font-bold cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
              </div>

              {activeNav === 'customers' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 border-y border-slate-200">
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Name</th>
                        <th className="py-2.5 px-3">Phone</th>
                        <th className="py-2.5 px-3">Location</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredCustomers.map((c, idx) => (
                        <tr key={c.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 px-3 font-semibold">{c.name}</td>
                          <td className="py-2.5 px-3">{c.phone}</td>
                          <td className="py-2.5 px-3">{c.location}</td>
                          <td className="py-2.5 px-3">
                            <StatusPill status={c.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-bold text-slate-600 border-y border-slate-200">
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Customer</th>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Amount</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredOrders.map((o, idx) => (
                        <tr key={o.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 text-slate-500">{idx + 1}</td>
                          <td className="py-2.5 px-3 font-semibold">{o.customer}</td>
                          <td className="py-2.5 px-3">{o.type}</td>
                          <td className="py-2.5 px-3 font-bold">{o.amount}</td>
                          <td className="py-2.5 px-3">
                            <StatusPill status={o.status} />
                          </td>
                          <td className="py-2.5 px-3 text-slate-500">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      {/* Quick Action Modal */}
      {quickModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickModal(null);
          }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 bg-[#07183B] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">
                {quickModal === 'customer'
                  ? 'Add New Customer'
                  : quickModal === 'vehicle'
                  ? 'Add New Vehicle'
                  : 'Send Notification'}
              </h3>
              <button
                type="button"
                onClick={() => setQuickModal(null)}
                className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickSubmit} className="p-5 space-y-3">
              {quickModal === 'notification' ? (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Broadcast Message
                  </label>
                  <textarea
                    rows={3}
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    placeholder="Write notification for buyers & sellers..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B1E42]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {quickModal === 'customer'
                        ? 'Customer Name'
                        : 'Vehicle Title'}
                    </label>
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder={
                        quickModal === 'customer'
                          ? 'e.g. Rajesh Mohanty'
                          : 'e.g. Volvo EC210 Excavator'
                      }
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B1E42]"
                    />
                  </div>
                  {quickModal === 'customer' && (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone
                        </label>
                        <input
                          type="tel"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="10-digit mobile"
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B1E42]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={formLocation}
                          onChange={(e) => setFormLocation(e.target.value)}
                          placeholder="e.g. Cuttack"
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B1E42]"
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setQuickModal(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#FFCC00] hover:bg-[#F2C000] text-xs font-bold text-[#0B1B3A] cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
