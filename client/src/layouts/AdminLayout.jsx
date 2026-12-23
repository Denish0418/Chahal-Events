import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  LogOut,
  ExternalLink,
  Bell,
  ShieldCheck,
} from 'lucide-react';
import { ADMIN_SIDEBAR_GROUPS } from '../constants/navigation';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout('/admin/login');
  };

  const renderSidebarLinks = (collapsed = false, onNavigate = undefined) => (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Admin Sidebar">
      {ADMIN_SIDEBAR_GROUPS.map((section) => (
        <div key={section.group}>
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
              {section.group}
            </p>
          )}
          <ul className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                        isActive
                          ? 'border border-[#D4AF37]/35 bg-[#D4AF37]/12 text-[#E5C76B] shadow-sm'
                          : 'border border-transparent text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]'
                      } ${collapsed ? 'justify-center px-2' : ''}`
                    }
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#0B0D12] text-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-white/10 bg-[#0D1017]/95 backdrop-blur-xl transition-all duration-200 lg:flex ${
          sidebarCollapsed ? 'w-[76px]' : 'w-68'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C76B]">
              <Sparkles className="h-4 w-4" />
            </span>
            {!sidebarCollapsed && (
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-[#F8FAFC] whitespace-nowrap">
                  Chahal <span className="gold-gradient-text">Admin</span>
                </span>
                <span className="text-[10px] tracking-[0.18em] text-[#64748B] uppercase">
                  Control Panel
                </span>
              </div>
            )}
          </Link>
        </div>

        {renderSidebarLinks(sidebarCollapsed)}

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            title={sidebarCollapsed ? 'Logout' : undefined}
            className={`flex w-full items-center gap-3 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-500/20 cursor-pointer ${
              sidebarCollapsed ? 'justify-center px-2' : ''
            }`}
          >
            <LogOut className="h-4.5 w-4.5 shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-white/10 bg-[#0D1017]">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center gap-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C76B]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Chahal <span className="gold-gradient-text">Admin</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderSidebarLinks(false, () => setMobileDrawerOpen(false))}

            <div className="border-t border-white/10 p-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-500/20 cursor-pointer"
              >
                <LogOut className="h-4.5 w-4.5 shrink-0" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="glass-nav sticky top-0 z-30 flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#CBD5E1] hover:bg-white/10 hover:text-[#F8FAFC] lg:hidden cursor-pointer"
              aria-label="Open admin sidebar"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#CBD5E1] transition hover:bg-white/10 hover:text-[#F8FAFC] lg:inline-flex cursor-pointer"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4.5 w-4.5" />
              ) : (
                <PanelLeftClose className="h-4.5 w-4.5" />
              )}
            </button>

            <span className="hidden text-sm font-medium text-[#CBD5E1] sm:inline">
              Admin Workspace
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/admin/notifications"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#CBD5E1] transition hover:bg-white/10 hover:text-[#E5C76B]"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition hover:bg-white/10 hover:text-[#F8FAFC]"
            >
              <span className="hidden sm:inline">View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            {/* Admin Identity Badge */}
            <div className="hidden items-center gap-2.5 rounded-xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-3 py-1.5 sm:flex">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5C76B]" />
              <div className="flex flex-col leading-tight">
                <span className="max-w-[140px] truncate text-xs font-semibold text-[#F8FAFC]">
                  {user?.name || 'Admin'}
                </span>
                <span className="max-w-[160px] truncate text-[10px] text-[#E5C76B]">
                  {user?.email || 'admin@chahalevents.com'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Admin Outlet */}
        <main className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
