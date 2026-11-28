import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-12 border-t-2 border-deep-espresso bg-white/80 px-4 sm:px-6 lg:px-8 py-8 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-start gap-3.5 max-w-md">
          <div className="w-10 h-10 rounded-xl bg-warm-ivory border-2 border-deep-espresso shadow-brutal-sm flex items-center justify-center shrink-0">
            <img
              src="/logo/cup-theory-icon.svg"
              alt="Cup Theory"
              className="w-6 h-6"
            />
          </div>
          <div>
            <span className="font-display text-lg font-black text-deep-espresso tracking-tight block leading-none">
              CUP THEORY
            </span>
            <p className="text-xs text-muted-brown mt-1.5 leading-relaxed">
              Specialty coffee, slow-steeped cold brews, and warm artisan bakes —
              freshly crafted to order.
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-deep-espresso"
        >
          <Link to="/" className="hover:text-rich-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1 py-0.5">
            Home
          </Link>
          <Link to="/menu" className="hover:text-rich-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1 py-0.5">
            Explore Menu
          </Link>
          <Link to="/cart" className="hover:text-rich-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1 py-0.5">
            My Cart
          </Link>
          <Link to="/orders" className="hover:text-rich-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1 py-0.5">
            My Orders
          </Link>
          <Link to="/profile" className="hover:text-rich-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rich-plum rounded px-1 py-0.5">
            My Profile
          </Link>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-deep-espresso/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-medium text-muted-brown">
        <span>© {new Date().getFullYear()} Cup Theory. All rights reserved.</span>
        <span className="font-bold tracking-[0.2em] uppercase">
          SIP • RELAX • REPEAT
        </span>
      </div>
    </footer>
  );
}
