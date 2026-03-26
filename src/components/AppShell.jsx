import { Bell, Menu, Search } from 'lucide-react'
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AppSidebar from './AppSidebar'

const titles = {
  '/dashboard': 'Dashboard',
  '/projects': 'Projects',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
}

function AppShell() {
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const title = titles[pathname] ?? 'Dashboard'

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#081733] to-[#061226] text-slate-100">
      <AppSidebar
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <section
        className={`min-h-screen transition-all duration-200 ${
          collapsed ? 'lg:ml-[88px]' : 'lg:ml-[278px]'
        }`}
      >
        <header className="sticky top-0 z-10 flex min-h-18 flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-[#1F2937] px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-white lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="m-0 text-2xl font-bold">{title}</h1>
              <p className="mt-0.5 text-sm text-slate-400">Welcome back, John</p>
            </div>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <label className="flex h-8 flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-[#061226] px-3 text-slate-400 sm:min-w-[220px] sm:flex-none lg:min-w-[320px]">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search projects, analytics..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </label>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-white"
            >
              <Bell size={20} />
            </button>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 text-sm font-semibold text-white"
            >
              JD
            </button>
          </div>
        </header>

        <main className="h-[calc(100vh-72px)] overflow-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </section>
    </div>
  )
}

export default AppShell
