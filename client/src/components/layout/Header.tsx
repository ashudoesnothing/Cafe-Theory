import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  User,
  ClipboardList,
  LogOut,
  ChevronDown,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';
import { getInitials } from '../../utils/format';

export function Header() {
  const navigate = useNavigate();
  const { customer, logout } = useAuthStore();
  const { cart, resetLocalCart } = useCartStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/menu?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/menu');
    }
  };

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    resetLocalCart();
    toast.success('Signed out of Cup Theory');
    navigate('/login');
  };

  const itemCount = cart?.itemCount ?? 0;

  return (
    <header className="sticky top-0 z-20 bg-warm-ivory/95 backdrop-blur-sm border-b-2 border-deep-espresso px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
      {/* Mobile Brand Icon */}
      <Link
        to="/"
        className="md:hidden flex items-center gap-2 shrink-0"
        aria-label="Cup Theory Home"
      >
        <div className="w-10 h-10 rounded-xl bg-white border-2 border-deep-espresso shadow-brutal-sm flex items-center justify-center">
          <img
            src="/logo/cup-theory-icon.svg"
            alt="Cup Theory"
            className="w-6 h-6"
          />
        </div>
      </Link>

      {/* Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="flex-1 max-w-xl relative"
      >
        <Search className="w-4 h-4 text-muted-brown absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search your favourite brew..."
          aria-label="Search your favourite brew"
          className="w-full pl-10 pr-9 py-2.5 bg-white border-2 border-deep-espresso rounded-lg font-sans text-sm text-deep-espresso placeholder:text-muted-brown/75 shadow-brutal-sm focus:outline-none focus:ring-2 focus:ring-rich-plum/40 focus:border-rich-plum transition-all"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            aria-label="Clear search text"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-brown hover:text-deep-espresso cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Right Actions: Cart + Profile Dropdown */}
      <div className="flex items-center gap-3 shrink-0">
        <Link
          to="/cart"
          aria-label="My Cart"
          className="relative w-11 h-11 rounded-lg bg-white border-2 border-deep-espresso shadow-brutal-sm flex items-center justify-center hover:bg-soft-lavender transition-colors"
        >
          <ShoppingCart className="w-5 h-5 text-deep-espresso" />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-md bg-rich-plum text-white border-2 border-deep-espresso text-[11px] font-extrabold flex items-center justify-center">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </Link>

        {/* Customer Avatar & Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            aria-expanded={dropdownOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-lg bg-white border-2 border-deep-espresso shadow-brutal-sm hover:bg-soft-lavender/60 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-md bg-rich-plum text-white font-sans font-bold text-xs flex items-center justify-center border border-deep-espresso">
              {customer ? getInitials(customer.name) : 'CT'}
            </div>
            <span className="hidden sm:block text-sm font-semibold text-deep-espresso max-w-[120px] truncate">
              {customer?.name || 'Guest'}
            </span>
            <ChevronDown className="w-4 h-4 text-muted-brown" />
          </button>

          {dropdownOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-56 bg-white border-2 border-deep-espresso rounded-xl shadow-brutal py-2 z-50"
            >
              {customer && (
                <div className="px-4 py-2.5 border-b-2 border-deep-espresso/10">
                  <p className="text-sm font-bold text-deep-espresso truncate">
                    {customer.name}
                  </p>
                  <p className="text-xs text-muted-brown truncate">{customer.email}</p>
                </div>
              )}

              <Link
                to="/profile"
                onClick={() => setDropdownOpen(false)}
                role="menuitem"
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-deep-espresso hover:bg-soft-lavender transition-colors"
              >
                <User className="w-4 h-4 text-rich-plum" />
                My Profile
              </Link>
              <Link
                to="/orders"
                onClick={() => setDropdownOpen(false)}
                role="menuitem"
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-deep-espresso hover:bg-soft-lavender transition-colors"
              >
                <ClipboardList className="w-4 h-4 text-rich-plum" />
                My Orders
              </Link>

              <div className="my-1 border-t border-deep-espresso/10" />

              <button
                type="button"
                onClick={handleLogout}
                role="menuitem"
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
