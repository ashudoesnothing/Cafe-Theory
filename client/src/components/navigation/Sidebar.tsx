import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Coffee,
  ShoppingCart,
  ClipboardList,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useCartStore } from '../../store/cartStore';

interface NavItem {
  label: string;
  to: string;
  icon: typeof Home;
  matchPrefixes: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', icon: Home, matchPrefixes: ['/'] },
  { label: 'Explore Menu', to: '/menu', icon: Coffee, matchPrefixes: ['/menu'] },
  {
    label: 'My Cart',
    to: '/cart',
    icon: ShoppingCart,
    matchPrefixes: ['/cart', '/checkout'],
  },
  {
    label: 'My Orders',
    to: '/orders',
    icon: ClipboardList,
    matchPrefixes: ['/orders'],
  },
  { label: 'My Profile', to: '/profile', icon: User, matchPrefixes: ['/profile'] },
];

const ITEM_HEIGHT = 52;
const ITEM_GAP = 8;
const ITEM_PITCH = ITEM_HEIGHT + ITEM_GAP;

export interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
  const itemCount = useCartStore((s) => s.cart?.itemCount ?? 0);

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => {
      if (item.to === '/') {
        return location.pathname === '/';
      }
      return item.matchPrefixes.some((prefix) =>
        location.pathname.startsWith(prefix)
      );
    })
  );

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={clsx(
          'hidden md:flex flex-col justify-between bg-deep-espresso text-white shrink-0 sticky top-0 h-screen select-none transition-[width] duration-300 ease-in-out z-30 border-r-2 border-deep-espresso',
          isCollapsed ? 'w-[84px]' : 'w-[260px]'
        )}
      >
        {/* Top Section: Brand + Navigation */}
        <div>
          {/* Brand Logo */}
          <div
            className={clsx(
              'flex items-center gap-3 h-20 border-b border-white/10 transition-all duration-300',
              isCollapsed ? 'justify-center px-2' : 'px-6'
            )}
          >
            <div className="w-10 h-10 rounded-xl bg-warm-ivory border-2 border-caramel flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#C99561]">
              <img
                src="/logo/cup-theory-icon.svg"
                alt="Cup Theory"
                className="w-7 h-7"
              />
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden whitespace-nowrap">
                <span className="font-display text-xl font-extrabold tracking-tight text-warm-ivory block leading-none">
                  CUP THEORY
                </span>
                <span className="text-[10px] font-sans font-semibold tracking-[0.22em] text-caramel uppercase block mt-1">
                  Brew &amp; Co.
                </span>
              </div>
            )}
          </div>

          {/* Navigation with Sliding Curved Concave Active Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="relative mt-6 pl-3"
          >
            {/* Sliding Curved Active Cutout (moves vertically while icons/labels stay fixed) */}
            <div
              aria-hidden="true"
              className="absolute left-3 right-0 bg-warm-ivory rounded-l-[20px] pointer-events-none z-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.15,0.64,1)]"
              style={{
                height: `${ITEM_HEIGHT}px`,
                transform: `translateY(${activeIndex * ITEM_PITCH}px)`,
              }}
            >
              {/* Top-right concave parabolic cutout */}
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 absolute -top-6 right-0 pointer-events-none"
                fill="none"
              >
                <path
                  d="M24 0 L24 24 L0 24 C 13.255 24 24 13.255 24 0 Z"
                  fill="#FFF9F1"
                />
              </svg>

              {/* Bottom-right concave parabolic cutout */}
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 absolute -bottom-6 right-0 pointer-events-none"
                fill="none"
              >
                <path
                  d="M24 24 L24 0 L0 0 C 13.255 0 24 10.745 24 24 Z"
                  fill="#FFF9F1"
                />
              </svg>
            </div>

            {/* Fixed-position Nav Items */}
            <ul className="relative z-10 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;
                const showBadge = item.to === '/cart' && itemCount > 0;

                return (
                  <li key={item.to} style={{ height: `${ITEM_HEIGHT}px` }}>
                    <NavLink
                      to={item.to}
                      title={isCollapsed ? item.label : undefined}
                      className={clsx(
                        'flex items-center h-full rounded-l-[20px] transition-colors duration-200 relative',
                        isCollapsed ? 'justify-center px-0 pr-3' : 'gap-3.5 px-4',
                        isActive
                          ? 'text-deep-espresso font-bold'
                          : 'text-warm-ivory/80 hover:text-white font-medium'
                      )}
                    >
                      <span className="relative shrink-0 flex items-center justify-center w-6 h-6">
                        <Icon
                          className={clsx(
                            'w-5 h-5 transition-colors duration-200',
                            isActive ? 'text-rich-plum' : 'text-current'
                          )}
                        />
                        {showBadge && isCollapsed && (
                          <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-caramel text-deep-espresso border border-deep-espresso text-[10px] font-extrabold flex items-center justify-center">
                            {itemCount > 99 ? '99+' : itemCount}
                          </span>
                        )}
                      </span>

                      {!isCollapsed && (
                        <span className="text-sm whitespace-nowrap flex-1">
                          {item.label}
                        </span>
                      )}

                      {!isCollapsed && showBadge && (
                        <span
                          className={clsx(
                            'mr-4 min-w-[24px] h-6 px-2 rounded-md text-xs font-extrabold flex items-center justify-center border-2 border-deep-espresso',
                            isActive
                              ? 'bg-rich-plum text-white'
                              : 'bg-caramel text-deep-espresso'
                          )}
                        >
                          {itemCount > 99 ? '99+' : itemCount}
                        </span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Section: Collapse/Expand Toggle */}
        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={clsx(
              'w-full flex items-center gap-3 py-2.5 px-3 rounded-lg border-2 border-white/20 text-warm-ivory/90 hover:bg-white/10 hover:text-white transition-colors cursor-pointer',
              isCollapsed && 'justify-center px-0'
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Collapse
                </span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (< md) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-deep-espresso border-t-3 border-deep-espresso px-2 py-1.5"
      >
        <ul className="grid grid-cols-5 gap-1">
          {NAV_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isActive = idx === activeIndex;
            const showBadge = item.to === '/cart' && itemCount > 0;

            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={clsx(
                    'flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors relative min-h-[48px]',
                    isActive
                      ? 'bg-warm-ivory text-deep-espresso font-bold'
                      : 'text-warm-ivory/80 hover:text-white'
                  )}
                >
                  <span className="relative">
                    <Icon
                      className={clsx(
                        'w-5 h-5',
                        isActive ? 'text-rich-plum' : 'text-current'
                      )}
                    />
                    {showBadge && (
                      <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-caramel text-deep-espresso border border-deep-espresso text-[9px] font-extrabold flex items-center justify-center">
                        {itemCount > 9 ? '9+' : itemCount}
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] mt-0.5 truncate max-w-full">
                    {item.label.replace('My ', '').replace('Explore ', '')}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
