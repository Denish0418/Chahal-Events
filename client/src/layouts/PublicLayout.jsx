import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  UserCircle2,
  LogOut,
  ChevronDown,
  MessageSquareMore,
  ShieldCheck,
} from 'lucide-react';
import {
  PUBLIC_NAV_LINKS,
  FOOTER_QUICK_LINKS,
  FOOTER_PORTAL_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_SOCIAL_LINKS,
} from '../constants/navigation';
import { useAuth } from '../context/AuthContext';

export default function PublicLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  // Close desktop user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = PUBLIC_NAV_LINKS.filter((link) => !(isAuthenticated && link.to === '/login'));

  const handleLogout = () => {
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    logout('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
      isActive
        ? 'text-[#E5C76B] bg-[#D4AF37]/10'
        : 'text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/[0.05]'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0D12] text-[#F8FAFC]">
      {/* Header / Navbar */}
      <header className="glass-nav sticky top-0 z-50">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#D4AF37]/25 to-[#D4AF37]/5 text-[#E5C76B] shadow-lg shadow-[#D4AF37]/10 transition-transform duration-200 group-hover:scale-105">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-wide text-[#F8FAFC]">
                Chahal <span className="gold-gradient-text">Events</span>
              </span>
              <span className="text-[10px] tracking-[0.22em] text-[#94A3B8] uppercase">
                Luxury Experiences
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}

            {/* Authenticated User Dropdown */}
            {isAuthenticated && (
              <div className="relative ml-1" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-sm font-medium text-[#F8FAFC] transition hover:border-[#D4AF37]/50 hover:bg-white/[0.08] cursor-pointer"
                >
                  <UserCircle2 className="h-4.5 w-4.5 text-[#D4AF37]" />
                  <span className="max-w-[120px] truncate">{user?.name || 'Account'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 ${
                      userMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2.5 w-60 overflow-hidden rounded-2xl border border-white/12 bg-[#131720]/95 p-2 shadow-2xl shadow-black/70 backdrop-blur-xl"
                  >
                    <div className="border-b border-white/10 px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-[#F8FAFC]">{user?.name}</p>
                      <p className="truncate text-xs text-[#94A3B8]">{user?.email}</p>
                    </div>

                    <div className="py-1.5 space-y-0.5">
                      <Link
                        to="/my-enquiries"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#CBD5E1] transition hover:bg-white/[0.06] hover:text-[#F8FAFC]"
                      >
                        <MessageSquareMore className="h-4 w-4 text-[#D4AF37]" />
                        My Enquiries
                      </Link>
                      <Link
                        to="/profile"
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#CBD5E1] transition hover:bg-white/[0.06] hover:text-[#F8FAFC]"
                      >
                        <UserCircle2 className="h-4 w-4 text-[#D4AF37]" />
                        Profile
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin/dashboard"
                          role="menuitem"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#E5C76B] transition hover:bg-[#D4AF37]/10"
                        >
                          <ShieldCheck className="h-4 w-4" />
                          Admin Dashboard
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-1.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-500/10 cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <Link
              to="/enquiry"
              className="ml-3 inline-flex items-center gap-1.5 rounded-xl bg-[#D4AF37] px-4.5 py-2.5 text-sm font-semibold text-[#0B0D12] shadow-lg shadow-[#D4AF37]/20 transition-all duration-200 hover:bg-[#E5C76B] hover:shadow-[#D4AF37]/30 active:scale-[0.98]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F8FAFC] transition hover:border-[#D4AF37]/50 hover:bg-white/10 lg:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`overflow-hidden border-white/10 bg-[#0D1017]/95 backdrop-blur-2xl transition-[max-height,opacity,border-top-width] duration-300 lg:hidden ${
            mobileMenuOpen ? 'max-h-[600px] border-t opacity-100' : 'max-h-0 border-t-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1.5 px-4 pb-6 pt-4" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={navLinkClass}
              >
                {link.label}
              </NavLink>
            ))}

            {isAuthenticated && (
              <div className="mt-2 space-y-1 border-t border-white/10 pt-3">
                <p className="px-3.5 text-xs font-semibold text-[#94A3B8]">
                  Signed in as <span className="text-[#F8FAFC]">{user?.name}</span>
                </p>
                <NavLink
                  to="/my-enquiries"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  My Enquiries
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={navLinkClass}
                >
                  Profile
                </NavLink>
                {isAdmin && (
                  <NavLink
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className={navLinkClass}
                  >
                    Admin Dashboard
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3.5 py-2 text-left text-sm font-medium text-rose-300 transition hover:bg-rose-500/10 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}

            <Link
              to="/enquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-semibold text-[#0B0D12] shadow-lg shadow-[#D4AF37]/20 hover:bg-[#E5C76B]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Page Outlet */}
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/10 bg-[#07090D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Summary */}
            <div className="space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#E5C76B]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="font-display text-xl font-semibold text-[#F8FAFC]">
                  Chahal <span className="gold-gradient-text">Events</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Bespoke luxury Indian event management for royal weddings, corporate summits, and
                unforgettable private celebrations.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-[#E5C76B]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Portals & Legal */}
            <div>
              <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase">
                Portals &amp; Legal
              </h3>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {FOOTER_PORTAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-[#E5C76B]">
                      {link.label}
                    </Link>
                  </li>
                ))}
                {FOOTER_LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors hover:text-[#E5C76B]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {FOOTER_SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#E5C76B]"
                    >
                      <span>{social.label}</span>
                      <span className="text-xs text-[#64748B]">({social.handle})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#64748B] sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Chahal Events. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <Link key={link.to} to={link.to} className="transition-colors hover:text-[#F8FAFC]">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
