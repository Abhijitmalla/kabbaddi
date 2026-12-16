import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Eye,
  Filter,
  Fuel,
  Handshake,
  Heart,
  LayoutGrid,
  List,
  MapPin,
  MoreHorizontal,
  Phone,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const VEHICLE_CATEGORIES = [
  { id: 'Cycle', label: 'Cycle', count: 120 },
  { id: 'Bike', label: 'Bike', count: 250 },
  { id: 'Car', label: 'Car', count: 180 },
  { id: 'SUV', label: 'SUV', count: 95 },
  { id: 'Van', label: 'Van', count: 70 },
  { id: 'Truck', label: 'Truck', count: 120 },
  { id: 'Tractor', label: 'Tractor', count: 85 },
  { id: 'Earthmover', label: 'Earthmover', count: 45 },
  { id: 'EV', label: 'EV', count: 60 },
];

const BRAND_OPTIONS = [
  'Hero',
  'Royal Enfield',
  'Maruti Suzuki',
  'Hyundai',
  'Tata Motors',
  'Mahindra',
  'Swaraj',
  'JCB',
  'Volvo',
  'Bajaj',
];

const FUEL_OPTIONS = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];

const INITIAL_VEHICLES = [
  {
    id: 1,
    title: 'Hero Cycle 26"',
    price: 4500,
    priceLabel: '₹ 4,500',
    category: 'Cycle',
    brand: 'Hero',
    fuel: 'Hybrid',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Bhubaneswar',
    timeAgo: '2 hrs ago',
    year: '2025',
    mileage: 'Dual Disc • 21-Speed',
    seller: 'Odisha Cycle Hub',
    phone: '+91 98765 43210',
    image: null,
  },
  {
    id: 2,
    title: 'Royal Enfield Bike',
    price: 175000,
    priceLabel: '₹ 1,75,000',
    category: 'Bike',
    brand: 'Royal Enfield',
    fuel: 'Petrol',
    badge: 'Used',
    badgeTone: 'bg-[#0F49BD]',
    location: 'Bhubaneswar',
    timeAgo: '3 hrs ago',
    year: '2023',
    mileage: '11,400 km • Classic 350',
    seller: 'Patia Auto Garage',
    phone: '+91 98765 43211',
    image: '/cat-bikes.jpg',
  },
  {
    id: 3,
    title: 'Maruti Swift',
    price: 650000,
    priceLabel: '₹ 6,50,000',
    category: 'Car',
    brand: 'Maruti Suzuki',
    fuel: 'Petrol',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Bhubaneswar',
    timeAgo: '4 hrs ago',
    year: '2024',
    mileage: '18,200 km • ZXi+',
    seller: 'Kalinga Motors',
    phone: '+91 98765 43212',
    image: '/cat-cars.jpg',
  },
  {
    id: 4,
    title: 'Hyundai Creta',
    price: 1250000,
    priceLabel: '₹ 12,50,000',
    category: 'SUV',
    brand: 'Hyundai',
    fuel: 'Diesel',
    badge: 'Used',
    badgeTone: 'bg-[#0F49BD]',
    location: 'Bhubaneswar',
    timeAgo: '5 hrs ago',
    year: '2023',
    mileage: '26,000 km • SX (O)',
    seller: 'Nayapalli Car Point',
    phone: '+91 98765 43213',
    image: '/hero-banner.png',
    imgClass: 'object-right',
  },
  {
    id: 5,
    title: 'Tata Nexon EV',
    price: 1450000,
    priceLabel: '₹ 14,50,000',
    category: 'EV',
    brand: 'Tata Motors',
    fuel: 'Electric',
    badge: 'Electric',
    badgeTone: 'bg-[#7C3AED]',
    location: 'Bhubaneswar',
    timeAgo: '6 hrs ago',
    year: '2024',
    mileage: '465 km Range • Long Range',
    seller: 'EcoDrive Bhubaneswar',
    phone: '+91 98765 43214',
    image: null,
    artwork: 'ev',
  },
  {
    id: 6,
    title: 'Swaraj Tractor',
    price: 750000,
    priceLabel: '₹ 7,50,000',
    category: 'Tractor',
    brand: 'Swaraj',
    fuel: 'Diesel',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Bhubaneswar',
    timeAgo: '1 day ago',
    year: '2023',
    mileage: '48 HP • 744 FE',
    seller: 'Cuttack Road Agri Mart',
    phone: '+91 98765 43215',
    image: '/hero-banner-v2.png',
    imgClass: 'object-right',
  },
  {
    id: 7,
    title: 'JCB Earthmover',
    price: 2400000,
    priceLabel: '₹ 24,00,000',
    category: 'Earthmover',
    brand: 'JCB',
    fuel: 'Diesel',
    badge: 'Used',
    badgeTone: 'bg-[#0F49BD]',
    location: 'Bhubaneswar',
    timeAgo: '1 day ago',
    year: '2022',
    mileage: '3DX EcoXpert • 1,450 hrs',
    seller: 'Eastern Heavy Equipments',
    phone: '+91 98765 43216',
    image: '/hero-banner-v3.png',
  },
  {
    id: 8,
    title: 'Tata Truck',
    price: 1800000,
    priceLabel: '₹ 18,00,000',
    category: 'Truck',
    brand: 'Tata Motors',
    fuel: 'Diesel',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Bhubaneswar',
    timeAgo: '1 day ago',
    year: '2023',
    mileage: 'Hyva Tipper • 10-Wheeler',
    seller: 'Odisha Fleet Traders',
    phone: '+91 98765 43217',
    image: '/cat-truck.jpg',
  },
  {
    id: 9,
    title: 'Maruti Eeco Cargo Van',
    price: 540000,
    priceLabel: '₹ 5,40,000',
    category: 'Van',
    brand: 'Maruti Suzuki',
    fuel: 'Petrol',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Cuttack',
    timeAgo: '2 days ago',
    year: '2024',
    mileage: '14,800 km • Commercial',
    seller: 'Kalinga Commercials',
    phone: '+91 98765 43218',
    image: '/cat-cars.jpg',
  },
  {
    id: 10,
    title: 'Bajaj Pulsar N160',
    price: 122000,
    priceLabel: '₹ 1,22,000',
    category: 'Bike',
    brand: 'Bajaj',
    fuel: 'Petrol',
    badge: 'Used',
    badgeTone: 'bg-[#0F49BD]',
    location: 'Bhubaneswar',
    timeAgo: '2 days ago',
    year: '2024',
    mileage: '6,200 km • Dual ABS',
    seller: 'Sahid Nagar Two-Wheelers',
    phone: '+91 98765 43219',
    image: '/cat-bikes.jpg',
  },
  {
    id: 11,
    title: 'Mahindra Scorpio-N',
    price: 1790000,
    priceLabel: '₹ 17,90,000',
    category: 'SUV',
    brand: 'Mahindra',
    fuel: 'Diesel',
    badge: 'For Sale',
    badgeTone: 'bg-[#16A34A]',
    location: 'Puri',
    timeAgo: '3 days ago',
    year: '2024',
    mileage: '19,000 km • Z8 Select',
    seller: 'Utkal SUV Arena',
    phone: '+91 98765 43220',
    image: '/hero-banner.png',
  },
  {
    id: 12,
    title: 'Volvo Hydraulic Excavator',
    price: 3650000,
    priceLabel: '₹ 36,50,000',
    category: 'Earthmover',
    brand: 'Volvo',
    fuel: 'Diesel',
    badge: 'Used',
    badgeTone: 'bg-[#0F49BD]',
    location: 'Rourkela',
    timeAgo: '4 days ago',
    year: '2021',
    mileage: 'EC210D • Verified Yard',
    seller: 'Kalinga Earthmovers',
    phone: '+91 98765 43221',
    image: '/hero-banner-v3.png',
  },
];

function formatRupees(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function VehicleCategoryIcon({ id }) {
  switch (id) {
    case 'Cycle':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <circle cx="20" cy="33" r="10.5" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="60" cy="33" r="10.5" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <path
            d="M20 33L34 19H50L60 33M34 19L39 33H20M50 19L53 12H58M31 15H38"
            fill="none"
            stroke="#0F49BD"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Bike':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <circle cx="20" cy="34" r="9.5" fill="#1E293B" />
          <circle cx="20" cy="34" r="4.8" fill="#CBD5E1" />
          <circle cx="60" cy="34" r="9.5" fill="#1E293B" />
          <circle cx="60" cy="34" r="4.8" fill="#CBD5E1" />
          <path d="M20 34L33 22L49 20L60 34" fill="none" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 21C30 16 40 16 48 18L55 12H60" fill="none" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'Car':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <path
            d="M12 31L17 22C19 19 23 17 28 17H49C54 17 58 19 61 23L68 25C71 26 72 28 72 31V34H12V31Z"
            fill="#2563EB"
            stroke="#1D4ED8"
            strokeWidth="1.4"
          />
          <path d="M24 23L28 19H47L53 23H24Z" fill="#DBEAFE" />
          <circle cx="23" cy="34" r="5.8" fill="#1E293B" />
          <circle cx="23" cy="34" r="2.6" fill="#E2E8F0" />
          <circle cx="59" cy="34" r="5.8" fill="#1E293B" />
          <circle cx="59" cy="34" r="2.6" fill="#E2E8F0" />
        </svg>
      );
    case 'SUV':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <path
            d="M10 31V20C10 17 13 15 17 15H47C52 15 56 17 59 21L68 23C71 24 72 26 72 31V34H10V31Z"
            fill="#CBD5E1"
            stroke="#475569"
            strokeWidth="1.5"
          />
          <path d="M16 22V18H45L53 22H16Z" fill="#334155" />
          <circle cx="22" cy="34" r="6.2" fill="#1E293B" />
          <circle cx="22" cy="34" r="2.8" fill="#E2E8F0" />
          <circle cx="58" cy="34" r="6.2" fill="#1E293B" />
          <circle cx="58" cy="34" r="2.8" fill="#E2E8F0" />
        </svg>
      );
    case 'Van':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <path
            d="M12 16C12 14 14 13 17 13H54C58 13 61 16 64 21L69 24V34H12V16Z"
            fill="#F1F5F9"
            stroke="#64748B"
            strokeWidth="1.5"
          />
          <rect x="17" y="17" width="14" height="7" rx="1" fill="#334155" />
          <rect x="34" y="17" width="13" height="7" rx="1" fill="#334155" />
          <path d="M50 17H57L62 24H50V17Z" fill="#93C5FD" />
          <circle cx="23" cy="35" r="5.4" fill="#1E293B" />
          <circle cx="23" cy="35" r="2.4" fill="#E2E8F0" />
          <circle cx="58" cy="35" r="5.4" fill="#1E293B" />
          <circle cx="58" cy="35" r="2.4" fill="#E2E8F0" />
        </svg>
      );
    case 'Truck':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <rect x="10" y="14" width="38" height="19" rx="2" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.2" />
          <path d="M48 18H61L68 25V33H48V18Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="1.2" />
          <path d="M51 20H59L64 25H51V20Z" fill="#EFF6FF" />
          <circle cx="22" cy="35" r="5.5" fill="#1E293B" />
          <circle cx="22" cy="35" r="2.5" fill="#CBD5E1" />
          <circle cx="58" cy="35" r="5.5" fill="#1E293B" />
          <circle cx="58" cy="35" r="2.5" fill="#CBD5E1" />
        </svg>
      );
    case 'Tractor':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <rect x="22" y="12" width="16" height="13" rx="2" fill="#16A34A" />
          <rect x="25" y="14" width="10" height="7" rx="1" fill="#BAE6FD" />
          <path d="M38 19H57L60 28H35V19Z" fill="#15803D" />
          <rect x="52" y="12" width="2.5" height="8" rx="1" fill="#334155" />
          <circle cx="27" cy="32" r="9.2" fill="#1E293B" />
          <circle cx="27" cy="32" r="4.2" fill="#FACC15" />
          <circle cx="56" cy="35" r="5.8" fill="#1E293B" />
          <circle cx="56" cy="35" r="2.6" fill="#FACC15" />
        </svg>
      );
    case 'Earthmover':
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <rect x="14" y="33" width="32" height="7" rx="3.5" fill="#334155" />
          <rect x="18" y="21" width="22" height="12" rx="2" fill="#EAB308" />
          <rect x="21" y="13" width="14" height="9" rx="1.5" fill="#38BDF8" stroke="#EAB308" strokeWidth="2" />
          <path d="M40 25L53 13L64 24L60 33" fill="none" stroke="#CA8A04" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M57 32L66 36L69 30Z" fill="#475569" />
        </svg>
      );
    case 'EV':
    default:
      return (
        <svg viewBox="0 0 80 48" className="w-14 h-9" aria-hidden="true">
          <path
            d="M11 31L16 22C18 19 22 17 27 17H48C53 17 57 19 60 23L66 25C69 26 70 28 70 31V34H11V31Z"
            fill="#0EA5E9"
            stroke="#0284C7"
            strokeWidth="1.4"
          />
          <path d="M23 23L27 19H46L52 23H23Z" fill="#E0F2FE" />
          <circle cx="22" cy="34" r="5.6" fill="#1E293B" />
          <circle cx="22" cy="34" r="2.4" fill="#E2E8F0" />
          <circle cx="57" cy="34" r="5.6" fill="#1E293B" />
          <circle cx="57" cy="34" r="2.4" fill="#E2E8F0" />
          <path d="M71 21H75V29H71M75 25H78" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

function CycleStudioArtwork() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F4F6F9] via-[#EAEFF5] to-[#DCE4EF] flex items-center justify-center p-3">
      <svg viewBox="0 0 240 150" className="w-full h-full drop-shadow-sm" aria-hidden="true">
        <ellipse cx="120" cy="126" rx="88" ry="8" fill="rgba(15,23,42,0.12)" />
        {/* Back & Front Tires */}
        <circle cx="66" cy="96" r="31" fill="none" stroke="#1E293B" strokeWidth="7" />
        <circle cx="66" cy="96" r="24" fill="none" stroke="#94A3B8" strokeWidth="1.6" />
        <circle cx="174" cy="96" r="31" fill="none" stroke="#1E293B" strokeWidth="7" />
        <circle cx="174" cy="96" r="24" fill="none" stroke="#94A3B8" strokeWidth="1.6" />
        {/* Frame */}
        <path
          d="M66 96L106 52H148L174 96M106 52L116 96H66M148 52L156 34H170M94 42H112"
          fill="none"
          stroke="#DC2626"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="116" cy="96" r="8" fill="#334155" />
        <circle cx="66" cy="96" r="4.5" fill="#DC2626" />
        <circle cx="174" cy="96" r="4.5" fill="#DC2626" />
        {/* Saddle */}
        <path d="M89 41H114" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function EvStudioArtwork() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#EEF6FF] via-[#DCEBFB] to-[#C6DFF8] flex items-center justify-center p-3">
      <svg viewBox="0 0 240 150" className="w-full h-full drop-shadow-sm" aria-hidden="true">
        <ellipse cx="120" cy="124" rx="92" ry="9" fill="rgba(15,23,42,0.14)" />
        {/* SUV Body */}
        <path
          d="M28 98L40 68C46 56 58 49 78 49H146C165 49 178 58 189 72L210 78C217 80 220 86 220 98V108H28V98Z"
          fill="#F8FAFC"
          stroke="#334155"
          strokeWidth="2.5"
        />
        {/* Roof & Windows */}
        <path d="M62 72L74 55H142L166 72H62Z" fill="#1E293B" />
        <path d="M108 55V72" stroke="#94A3B8" strokeWidth="2.5" />
        {/* Electric Teal Accent */}
        <path d="M36 93H212" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="196" y="80" width="16" height="7" rx="2.5" fill="#38BDF8" />
        {/* Wheels */}
        <circle cx="68" cy="108" r="18" fill="#0F172A" />
        <circle cx="68" cy="108" r="9" fill="#CBD5E1" />
        <circle cx="178" cy="108" r="18" fill="#0F172A" />
        <circle cx="178" cy="108" r="9" fill="#CBD5E1" />
        {/* EV Lightning Badge */}
        <path d="M26 42L18 56H25L22 68L32 52H25L26 42Z" fill="#7C3AED" />
      </svg>
    </div>
  );
}

export default function Vehicle({ user, onLogout }) {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [maxPrice, setMaxPrice] = useState(5000000);
  const [appliedFilters, setAppliedFilters] = useState({
    categories: [],
    brand: '',
    fuels: [],
    maxPrice: 5000000,
  });

  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [showAllCats, setShowAllCats] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [activeVehicle, setActiveVehicle] = useState(null);
  const [contactVehicle, setContactVehicle] = useState(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    title: '',
    category: 'Car',
    brand: 'Maruti Suzuki',
    fuel: 'Petrol',
    price: '',
    location: 'Bhubaneswar',
  });

  const perPage = 8;

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCategoryTileClick = (catId) => {
    const nextCats =
      appliedFilters.categories.length === 1 &&
        appliedFilters.categories[0] === catId
        ? []
        : [catId];
    setSelectedCategories(nextCats);
    setAppliedFilters((prev) => ({ ...prev, categories: nextCats }));
    setCurrentPage(1);
  };

  const toggleCheckbox = (value, list, setter) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const handleApplyFilter = (e) => {
    e?.preventDefault();
    setAppliedFilters({
      categories: selectedCategories,
      brand: selectedBrand,
      fuels: selectedFuels,
      maxPrice,
    });
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const handleResetFilter = () => {
    setSelectedCategories([]);
    setSelectedBrand('');
    setSelectedFuels([]);
    setMaxPrice(5000000);
    setAppliedFilters({
      categories: [],
      brand: '',
      fuels: [],
      maxPrice: 5000000,
    });
    setCurrentPage(1);
  };

  const handleAddVehicle = (e) => {
    e.preventDefault();
    if (!newVehicle.title.trim() || !newVehicle.price) return;
    const numericPrice = Math.max(500, Number(newVehicle.price) || 0);
    const created = {
      id: Date.now(),
      title: newVehicle.title.trim(),
      price: numericPrice,
      priceLabel: formatRupees(numericPrice),
      category: newVehicle.category,
      brand: newVehicle.brand,
      fuel: newVehicle.fuel,
      badge: newVehicle.fuel === 'Electric' ? 'Electric' : 'For Sale',
      badgeTone:
        newVehicle.fuel === 'Electric' ? 'bg-[#7C3AED]' : 'bg-[#16A34A]',
      location: newVehicle.location.trim() || 'Bhubaneswar',
      timeAgo: 'Just now',
      year: '2026',
      mileage: 'Verified Listing',
      seller: user?.fullName || 'Verified Seller',
      phone: '+91 98765 43210',
      image:
        newVehicle.category === 'Bike'
          ? '/cat-bikes.jpg'
          : newVehicle.category === 'Truck'
            ? '/cat-truck.jpg'
            : newVehicle.category === 'Tractor'
              ? '/hero-banner-v2.png'
              : newVehicle.category === 'Earthmover'
                ? '/hero-banner-v3.png'
                : newVehicle.category === 'Cycle'
                  ? null
                  : '/cat-cars.jpg',
    };
    setVehicles((prev) => [created, ...prev]);
    setNewVehicle({
      title: '',
      category: 'Car',
      brand: 'Maruti Suzuki',
      fuel: 'Petrol',
      price: '',
      location: 'Bhubaneswar',
    });
    setListModalOpen(false);
    setCurrentPage(1);
  };

  const filteredVehicles = useMemo(() => {
    const base = vehicles.filter((v) => {
      if (
        appliedFilters.categories.length > 0 &&
        !appliedFilters.categories.includes(v.category)
      ) {
        return false;
      }
      if (appliedFilters.brand && v.brand !== appliedFilters.brand) {
        return false;
      }
      if (
        appliedFilters.fuels.length > 0 &&
        !appliedFilters.fuels.includes(v.fuel)
      ) {
        return false;
      }
      if (v.price > appliedFilters.maxPrice) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [vehicles, appliedFilters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredVehicles.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVehicles = filteredVehicles.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const visibleCategories = showAllCats
    ? VEHICLE_CATEGORIES
    : VEHICLE_CATEGORIES;

  const isUnfiltered =
    appliedFilters.categories.length === 0 &&
    !appliedFilters.brand &&
    appliedFilters.fuels.length === 0 &&
    appliedFilters.maxPrice === 5000000 &&
    vehicles.length === INITIAL_VEHICLES.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9] text-slate-900">
      <Header user={user} onLogout={onLogout} activePage="Vehicles" />

      <main className="flex-1 w-full">
        {/* 1. Hero Banner */}
        <section className="relative w-full bg-[#071D48] text-white overflow-hidden">
          {/* Right Composite Showcase Image */}
          <div className="hidden md:block absolute inset-y-0 right-0 w-[64%] pointer-events-none">
            <img
              src="/hero-banner-v3.png"
              alt="From Cycle to Earthmovers vehicle marketplace"
              className="w-full h-full object-cover object-center animate-hero-zoom opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071D48] via-[#071D48]/55 to-transparent" />
          </div>

          <div className="relative z-10 w-full md:w-[54%] px-5 sm:px-8 lg:px-12 py-9 sm:py-12 lg:py-14">
            <div className="max-w-xl animate-fade-slide-up">
              <span className="inline-block bg-[#FFCC00] text-[#0B1B3A] font-extrabold text-xs px-4 py-1 rounded-full tracking-wide shadow-xs mb-3.5">
                Browse &amp; Buy
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.06] tracking-tight">
                Our <span className="text-[#FFCC00]">Vehicles</span>
              </h1>
              <p className="mt-2.5 text-base sm:text-xl font-bold text-white leading-snug">
                From Cycle to Earthmovers &ndash;{' '}
                <span className="text-[#FFCC00]">Find It Here!</span>
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                Explore a wide range of vehicles for sale and purchase with
                trusted platform.
              </p>
              <button
                type="button"
                onClick={() => setListModalOpen(true)}
                className="mt-5 inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md shadow-amber-500/20 transition hover:scale-[1.03] cursor-pointer"
              >
                <span>List Your Vehicle</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Mobile Hero Image Strip */}
          <div className="md:hidden relative w-full h-44 bg-[#051536] border-t border-white/10 overflow-hidden">
            <img
              src="/hero-banner-v3.png"
              alt="Earthmover and vehicles showcase"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#071D48]/80 to-transparent pointer-events-none" />
          </div>
        </section>

        {/* Page Container */}
        <div className="w-full px-4 sm:px-8 lg:px-12 pb-10 space-y-6">
          {/* 2. Quick Vehicle Category Strip */}
          <section className="relative z-20 -mt-5 sm:-mt-6 bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/80 shadow-sm p-3 sm:p-4">
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
              {visibleCategories.map((cat) => {
                const isActive = appliedFilters.categories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryTileClick(cat.id)}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 transition cursor-pointer ${isActive
                      ? 'bg-[#EEF4FF] border-[#0F49BD] ring-2 ring-[#0F49BD]/25 shadow-xs'
                      : 'bg-[#F8FAFC] border-slate-200/70 hover:bg-white hover:border-[#0F49BD]/40 hover:shadow-xs'
                      }`}
                  >
                    <VehicleCategoryIcon id={cat.id} />
                    <span className="text-xs font-bold text-[#0B1B3A] truncate max-w-full">
                      {cat.label}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setShowAllCats((prev) => !prev);
                  if (appliedFilters.categories.length > 0) {
                    handleResetFilter();
                  }
                }}
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200/70 bg-[#F8FAFC] hover:bg-white hover:border-[#0F49BD]/40 px-2 py-2.5 transition cursor-pointer"
              >
                <div className="w-14 h-9 flex items-center justify-center text-[#0B2B6B]">
                  <MoreHorizontal className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#0B1B3A]">
                  {appliedFilters.categories.length > 0 ? 'All' : 'More'}
                </span>
              </button>
            </div>
          </section>

          {/* 3. Sidebar Filter + Listings Area */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Mobile Filter Trigger */}
            <div className="lg:hidden flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-[#0B1E42] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#FFCC00]" />
                <span>Filter Vehicles</span>
              </button>
              {appliedFilters.categories.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilter}
                  className="text-xs font-bold text-[#0F49BD] hover:underline cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* Left Filter Sidebar */}
            <aside
              className={`lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden ${mobileFilterOpen ? 'block' : 'hidden lg:block'
                }`}
            >
              <div className="bg-gradient-to-r from-[#071D48] to-[#0E367C] text-white px-4 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Filter className="w-4 h-4 text-[#FFCC00] stroke-[2.4]" />
                  <h2 className="text-base font-extrabold">Filter Vehicles</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="lg:hidden p-1 text-slate-300 hover:text-white cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleApplyFilter} className="p-4 space-y-4">
                {/* Category Checklist */}
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0B1B3A] mb-2">
                    Category
                  </h3>
                  <div className="space-y-1.5">
                    {VEHICLE_CATEGORIES.map((cat) => {
                      const checked = selectedCategories.includes(cat.id);
                      return (
                        <label
                          key={cat.id}
                          className="flex items-center justify-between text-xs text-slate-700 cursor-pointer hover:text-[#0F49BD]"
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                toggleCheckbox(
                                  cat.id,
                                  selectedCategories,
                                  setSelectedCategories
                                )
                              }
                              className="w-3.5 h-3.5 rounded border-slate-300 accent-[#0F49BD] cursor-pointer"
                            />
                            <span className={checked ? 'font-bold text-[#0B1B3A]' : ''}>
                              {cat.label} ({cat.count})
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Brand Select */}
                <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0B1B3A] mb-2">
                    Brand
                  </h3>
                  <div className="relative">
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl text-slate-700 appearance-none focus:outline-none focus:border-[#0F49BD] cursor-pointer"
                    >
                      <option value="">Select Brand</option>
                      {BRAND_OPTIONS.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Fuel Type Checklist */}
                <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0B1B3A] mb-2">
                    Fuel Type
                  </h3>
                  <div className="space-y-1.5">
                    {FUEL_OPTIONS.map((fuel) => {
                      const checked = selectedFuels.includes(fuel);
                      return (
                        <label
                          key={fuel}
                          className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer hover:text-[#0F49BD]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleCheckbox(fuel, selectedFuels, setSelectedFuels)
                            }
                            className="w-3.5 h-3.5 rounded border-slate-300 accent-[#0F49BD] cursor-pointer"
                          />
                          <span>{fuel}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Price Range Slider */}
                <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#0B1B3A] mb-2">
                    Price Range
                  </h3>
                  <input
                    type="range"
                    min={5000}
                    max={5000000}
                    step={25000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#FFCC00] cursor-pointer"
                    aria-label="Maximum price range"
                  />
                  <div className="mt-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-center text-xs font-bold text-[#0B1B3A]">
                    ₹0 &ndash; {formatRupees(maxPrice)}
                  </div>
                </div>

                {/* Filter Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-extrabold text-xs py-2.5 rounded-full shadow-xs transition cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Apply Filter</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetFilter}
                    className="w-full inline-flex items-center justify-center gap-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs py-2 rounded-full transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>
            </aside>

            {/* Right Listings Area */}
            <div className="lg:col-span-9 space-y-4">
              {/* Top Sort & View Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs px-4 py-3">
                <p className="text-xs sm:text-sm text-slate-600">
                  Showing{' '}
                  <span className="font-extrabold text-[#0B1B3A]">
                    {filteredVehicles.length === 0
                      ? '0'
                      : `${(safePage - 1) * perPage + 1}–${Math.min(
                        safePage * perPage,
                        filteredVehicles.length
                      )}`}
                  </span>{' '}
                  of{' '}
                  <span className="font-extrabold text-[#0B1B3A]">
                    {isUnfiltered ? '1,020' : filteredVehicles.length}
                  </span>{' '}
                  vehicles
                </p>

                <div className="flex items-center gap-2.5">
                  <label className="flex items-center gap-2 text-xs text-slate-600">
                    <span>Sort by:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0B1B3A] bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F49BD] cursor-pointer"
                    >
                      <option value="latest">Latest First</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </label>

                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`p-1.5 rounded-lg transition cursor-pointer ${viewMode === 'grid'
                        ? 'bg-[#FFCC00] text-[#0B1B3A] shadow-2xs'
                        : 'text-slate-600 hover:text-[#0B1B3A]'
                        }`}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`p-1.5 rounded-lg transition cursor-pointer ${viewMode === 'list'
                        ? 'bg-[#FFCC00] text-[#0B1B3A] shadow-2xs'
                        : 'text-slate-600 hover:text-[#0B1B3A]'
                        }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Vehicle Cards Grid or List */}
              {paginatedVehicles.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
                  <p className="text-base font-extrabold text-[#0B1B3A]">
                    No vehicles match the selected filters
                  </p>
                  <p className="text-xs text-slate-500">
                    Try increasing your price limit or resetting category/brand
                    filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilter}
                    className="inline-flex items-center gap-1.5 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs px-5 py-2.5 rounded-full cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Filters</span>
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'
                      : 'space-y-3.5'
                  }
                >
                  {paginatedVehicles.map((v) => {
                    const isWishlisted = wishlist.includes(v.id);
                    const isList = viewMode === 'list';

                    return (
                      <article
                        key={v.id}
                        className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden hover:-translate-y-0.5 hover:shadow-md hover:border-[#0F49BD]/30 transition duration-200 flex ${isList ? 'flex-col sm:flex-row' : 'flex-col'
                          }`}
                      >
                        {/* Thumbnail Box */}
                        <div
                          className={`relative bg-slate-100 overflow-hidden shrink-0 ${isList
                            ? 'w-full sm:w-56 aspect-[16/10] sm:aspect-auto sm:min-h-[155px]'
                            : 'w-full aspect-[16/10]'
                            }`}
                        >
                          {v.image ? (
                            <img
                              src={v.image}
                              alt={v.title}
                              className={`w-full h-full object-cover ${v.imgClass || 'object-center'
                                }`}
                            />
                          ) : v.artwork === 'ev' ? (
                            <EvStudioArtwork />
                          ) : (
                            <CycleStudioArtwork />
                          )}

                          <span
                            className={`absolute top-2.5 left-2.5 ${v.badgeTone} text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-md shadow-xs`}
                          >
                            {v.badge}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleWishlist(v.id)}
                            aria-label={`Save ${v.title} to wishlist`}
                            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 shadow-sm flex items-center justify-center hover:scale-110 transition cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${isWishlisted
                                ? 'fill-red-500 text-red-500'
                                : 'text-slate-600'
                                }`}
                            />
                          </button>
                        </div>

                        {/* Card Details */}
                        <div className="flex-1 p-3.5 flex flex-col justify-between gap-2.5">
                          <div>
                            <h3 className="text-sm font-extrabold text-[#0B1B3A] truncate">
                              {v.title}
                            </h3>
                            <p className="text-base font-extrabold text-[#16A34A] mt-0.5">
                              {v.priceLabel}
                            </p>
                            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                              <span className="flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 text-[#0F49BD] shrink-0" />
                                <span className="truncate">{v.location}</span>
                              </span>
                              <span className="flex items-center gap-1 shrink-0">
                                <Clock className="w-3 h-3 text-slate-400" />
                                <span>{v.timeAgo}</span>
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => setActiveVehicle(v)}
                              className="inline-flex items-center justify-center gap-1 px-1.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-[#0B1B3A] whitespace-nowrap transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#0F49BD] shrink-0" />
                              <span>View Details</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setContactVehicle(v)}
                              className="inline-flex items-center justify-center gap-1 px-1.5 py-2 rounded-lg bg-[#FFCC00] hover:bg-[#F2C000] text-[11px] font-bold text-[#0B1B3A] whitespace-nowrap transition cursor-pointer"
                            >
                              <Phone className="w-3.5 h-3.5 stroke-[2.2] shrink-0" />
                              <span>Contact Seller</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Pagination Row */}
              {filteredVehicles.length > 0 && (
                <div className="flex items-center justify-center gap-1.5 pt-2">
                  {[1, 2, 3].map((p) => {
                    const disabled = p > totalPages;
                    return (
                      <button
                        key={p}
                        type="button"
                        disabled={disabled}
                        onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition ${safePage === p
                          ? 'bg-[#0B1E42] text-white shadow-xs'
                          : disabled
                            ? 'bg-white/60 text-slate-300 border border-slate-200 cursor-not-allowed'
                            : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0F49BD] cursor-pointer'
                          }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                  <span className="px-1.5 text-xs font-bold text-slate-400">
                    &hellip;
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-500 flex items-center justify-center">
                    85
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((p) => (p < totalPages ? p + 1 : 1))
                    }
                    className="inline-flex items-center gap-1 px-3 h-8 rounded-lg bg-white border border-slate-200 hover:border-[#0F49BD] text-xs font-bold text-[#0B1B3A] transition cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 4. Want to Sell Your Vehicle? CTA Strip */}
          <section className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#071C42] via-[#0B2D6A] to-[#081D45] text-white shadow-md px-5 py-6 sm:px-8 sm:py-7">
            <img
              src="/cat-cars.jpg"
              alt=""
              aria-hidden="true"
              className="hidden md:block absolute right-0 top-0 h-full w-64 object-cover opacity-20 pointer-events-none [mask-image:linear-gradient(270deg,black,transparent)]"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFCC00]/15 border border-[#FFCC00]/35 flex items-center justify-center text-[#FFCC00] shrink-0">
                  <Handshake className="w-7 h-7 stroke-[2]" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    Want to{' '}
                    <span className="text-[#FFCC00]">Sell Your Vehicle?</span>
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-200">
                    List your vehicle for free and reach thousands of buyers.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setListModalOpen(true)}
                className="inline-flex items-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition hover:scale-[1.03] cursor-pointer shrink-0"
              >
                <span>Post Your Ad Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* View Details Modal */}
      {activeVehicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVehicle.title}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-dropdown-item">
            <div className="relative h-48 bg-slate-100">
              {activeVehicle.image ? (
                <img
                  src={activeVehicle.image}
                  alt={activeVehicle.title}
                  className={`w-full h-full object-cover ${activeVehicle.imgClass || 'object-center'
                    }`}
                />
              ) : activeVehicle.artwork === 'ev' ? (
                <EvStudioArtwork />
              ) : (
                <CycleStudioArtwork />
              )}
              <button
                type="button"
                onClick={() => setActiveVehicle(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B1B3A]">
                    {activeVehicle.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeVehicle.brand} &bull; {activeVehicle.category}
                  </p>
                </div>
                <span className="text-lg font-extrabold text-[#16A34A]">
                  {activeVehicle.priceLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs bg-[#F4F8FE] rounded-xl p-3 border border-slate-200/70">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Fuel className="w-3.5 h-3.5 text-[#0F49BD]" />
                  <span>Fuel: {activeVehicle.fuel}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-[#0F49BD]" />
                  <span>{activeVehicle.location}</span>
                </div>
                <div className="col-span-2 text-slate-600 font-medium">
                  Specs: {activeVehicle.year} &bull; {activeVehicle.mileage}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const target = activeVehicle;
                    setActiveVehicle(null);
                    setContactVehicle(target);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-bold text-xs py-2.5 rounded-full cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Contact Seller</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveVehicle(null)}
                  className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Seller Modal */}
      {contactVehicle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Seller"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-dropdown-item">
            <div className="bg-[#0B1E42] text-white px-5 py-3.5 flex items-center justify-between">
              <span className="text-sm font-extrabold">Seller Contact</span>
              <button
                type="button"
                onClick={() => setContactVehicle(null)}
                aria-label="Close seller contact"
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <p className="font-bold text-[#0B1B3A] text-sm">
                {contactVehicle.seller}
              </p>
              <p className="text-slate-600">
                Vehicle:{' '}
                <span className="font-bold text-[#0B1B3A]">
                  {contactVehicle.title}
                </span>{' '}
                ({contactVehicle.priceLabel})
              </p>
              <a
                href={`tel:${contactVehicle.phone.replace(/\s+/g, '')}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-extrabold py-2.5 rounded-full"
              >
                <Phone className="w-4 h-4" />
                <span>Call {contactVehicle.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* List Your Vehicle Modal */}
      {listModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="List Your Vehicle"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-dropdown-item">
            <div className="bg-[#0B1E42] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FFCC00] text-[#0B1B3A] flex items-center justify-center">
                  <Plus className="w-4 h-4 stroke-[2.8]" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold">List Your Vehicle</h2>
                  <p className="text-[11px] text-slate-300">
                    Publish your vehicle directly to the marketplace
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setListModalOpen(false)}
                aria-label="Close list modal"
                className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddVehicle} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-[#0B1B3A] mb-1">
                  Vehicle Title *
                </label>
                <input
                  type="text"
                  required
                  value={newVehicle.title}
                  onChange={(e) =>
                    setNewVehicle((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="e.g. Honda City ZX"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F49BD]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#0B1B3A] mb-1">
                    Category
                  </label>
                  <select
                    value={newVehicle.category}
                    onChange={(e) =>
                      setNewVehicle((p) => ({ ...p, category: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    {VEHICLE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#0B1B3A] mb-1">
                    Brand
                  </label>
                  <select
                    value={newVehicle.brand}
                    onChange={(e) =>
                      setNewVehicle((p) => ({ ...p, brand: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    {BRAND_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#0B1B3A] mb-1">
                    Fuel Type
                  </label>
                  <select
                    value={newVehicle.fuel}
                    onChange={(e) =>
                      setNewVehicle((p) => ({ ...p, fuel: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  >
                    {FUEL_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#0B1B3A] mb-1">
                    Price (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={500}
                    value={newVehicle.price}
                    onChange={(e) =>
                      setNewVehicle((p) => ({ ...p, price: e.target.value }))
                    }
                    placeholder="e.g. 550000"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F49BD]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#0B1B3A] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={newVehicle.location}
                  onChange={(e) =>
                    setNewVehicle((p) => ({ ...p, location: e.target.value }))
                  }
                  placeholder="Bhubaneswar"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F49BD]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setListModalOpen(false)}
                  className="flex-1 py-2.5 rounded-full border border-slate-200 font-bold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-[#FFCC00] hover:bg-[#F2C000] text-[#0B1B3A] font-extrabold cursor-pointer"
                >
                  Publish Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
