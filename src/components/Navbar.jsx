import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ onShowAll, onHome, isAllTools }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const showAllTools = () => {
    onShowAll()
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <button className="flex items-center gap-3 text-left" onClick={onHome} aria-label="RSAGENCY home">
          <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-ink text-sm font-bold tracking-tight text-white shadow-sm">
            RS
          </span>
          <span className="text-[15px] font-bold tracking-[-0.03em] text-ink">
            RSAGENCY<span className="ml-1 font-medium text-slate-400">tools</span>
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          <button onClick={onHome} className={`nav-link ${!isAllTools ? 'nav-link-active' : ''}`}>Home</button>
          <button onClick={showAllTools} className={`nav-link ${isAllTools ? 'nav-link-active' : ''}`}>All tools</button>
          <a href="#categories" className="nav-link">Categories</a>
        </div>

        <div className="hidden md:block">
          <button onClick={showAllTools} className="button-primary !py-2.5">
            Explore tools <ArrowUpRight size={15} />
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
          <button onClick={() => { onHome(); setMenuOpen(false) }} className="mobile-nav-link">Home</button>
          <button onClick={showAllTools} className="mobile-nav-link">All tools</button>
          <a href="#categories" onClick={() => setMenuOpen(false)} className="mobile-nav-link">Categories</a>
        </div>
      )}
    </header>
  )
}
