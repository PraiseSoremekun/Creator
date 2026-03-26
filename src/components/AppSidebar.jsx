import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  PanelLeft,
  Settings,
  X,
} from 'lucide-react'
import { createElement } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function SidebarLink({ to, label, icon: Icon, collapsed, onClick }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition ${
          isActive
            ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white'
            : 'text-slate-300 hover:bg-slate-700/60 hover:text-white'
        }`
      }
      onClick={onClick}
    >
      {createElement(Icon, { size: 18 })}
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}

function AppSidebar({
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex border-r border-slate-600 bg-[#1F2937] px-5 pt-7 pb-10 transition-all duration-200 ${
          collapsed ? 'w-[88px]' : 'w-[278px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex w-full flex-col">
          <div className="mb-6 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-[20px] font-bold">
                C
              </span>
              {!collapsed && (
                <div className="min-w-0">
                  <strong className="block text-[22px] text-white">Creator</strong>
                  <small className="block text-[12px] text-slate-400">Dashboard</small>
                </div>
              )}
            </div>
            <button
              type="button"
              className="hidden h-9 w-9 items-center justify-center rounded-lg bg-slate-700 text-white lg:inline-flex"
              onClick={onToggleCollapsed}
              aria-label="Toggle sidebar"
            >
              <PanelLeft size={18} />
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-700 text-white lg:hidden"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-col mt-6 gap-2">
            {navItems.map((item) => (
              <SidebarLink
                key={item.to}
                to={item.to}
                label={item.label}
                icon={item.icon}
                collapsed={collapsed}
                onClick={onCloseMobile}
              />
            ))}
          </nav>

          <div className="mt-auto flex items-center gap-2 rounded-xl bg-[#061226] p-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold">
              JD
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <strong className="block text-sm text-white">John Doe</strong>
                <small className="block truncate text-xs text-slate-400">
                  john@example.com
                </small>
              </div>
            )}
          </div>
        </div>
      </aside>
      <div
        className={`fixed inset-0 z-20 bg-black/50 transition ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        } lg:hidden`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
    </>
  )
}

export default AppSidebar
