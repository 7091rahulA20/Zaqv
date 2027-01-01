import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'tools', path: '/tools', label: 'Explore Tools' },
  { id: 'about', path: '/about', label: 'About Us' },
  { id: 'contact', path: '/contact', label: 'Contact Us' },
]

export default function Header({
  brandLogo,
  pageIndicator,
  currentPage,
  onNavigatePath,
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSelect = (path) => (event) => {
    event.preventDefault()
    onNavigatePath(path)
    setMenuOpen(false)
  }

  return (
    <header className="relative z-20 mx-auto max-w-7xl px-5 pb-3 pt-6 sm:px-8 sm:pt-8">
      <div className="flex items-center justify-between gap-4">
        <a
          href="/"
          onClick={handleSelect('/')}
          className="font-hand text-2xl font-bold tracking-wide text-[#063D2D] transition-colors duration-200 hover:text-[#082F25] sm:text-[28px]"
        >
          {brandLogo}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={handleSelect(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#063D2D]'
                    : 'text-[#69675C] hover:text-[#063D2D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-[#F5B629]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center rounded-full border border-[#DCD2B9] bg-[#FFFDF6] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#063D2D] shadow-sm sm:inline-flex">
            {pageIndicator}
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD2B9] bg-[#FFFDF6] text-[#063D2D] transition-colors hover:bg-[#063D2D] hover:text-[#FFFDF6] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mt-3 flex flex-col gap-1 rounded-2xl border border-[#DCD2B9] bg-[#FFFDF6] p-3 shadow-card md:hidden"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.id
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={handleSelect(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#063D2D] font-semibold text-[#FFFDF6]'
                    : 'text-[#17251F] hover:bg-[#F8F1DF]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-[#F5B629]" />
                )}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
