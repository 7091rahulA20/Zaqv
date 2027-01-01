import { ArrowRight } from 'lucide-react'
import { FooterLeftLeaf, FooterRightLeaf } from './BotanicalLeaves.jsx'

export default function ShowcaseFooter({
  toolCount,
  categories,
  onNavigatePath,
}) {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/tools', label: 'Explore Tools' },
    { path: '/guides', label: 'Guides' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact Us' },
  ]

  const handleLink = (path) => (event) => {
    event.preventDefault()
    onNavigatePath(path)
  }

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#082F25] text-[#FFFDF6]"
    >
      <FooterLeftLeaf />
      <FooterRightLeaf />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#1A4D3E]">
          {/* Column 1 */}
          <div className="lg:pr-8">
            <a
              href="/"
              onClick={handleLink('/')}
              className="flex items-center gap-3.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5B629] font-hand text-xl font-bold text-[#082F25]">
                RS
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#FFFDF6]">
                  RSAGENCY Tools
                </p>
                <p className="text-xs text-[#DCD2B9]">
                  All-in-One Online Tools Platform
                </p>
              </div>
            </a>

            <p className="mt-4 text-xs leading-relaxed text-[#DCD2B9]">
              {toolCount} curated online tools organized in one simple, fast hub
              for everyday creation.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:px-8">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5B629]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCD2B9]">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={handleLink(link.path)}
                    className="transition-colors duration-200 hover:text-[#F5B629]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Tool Categories */}
          <div className="lg:px-8">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5B629]">
              Tool Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCD2B9]">
              {categories
                .filter((cat) => cat !== 'All tools')
                .map((category) => (
                  <li key={category}>{category}</li>
                ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:pl-8">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F5B629]">
              Have a Question?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#DCD2B9]">
              Have a suggestion or need help using our tools? Reach out to our
              team anytime.
            </p>
            <a
              href="/contact"
              onClick={handleLink('/contact')}
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#F5B629] px-5 py-2.5 text-xs font-bold text-[#082F25] transition-colors duration-200 hover:bg-[#ffd05c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFDF6]"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom horizontal divider & copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1A4D3E] pt-6 text-xs text-[#DCD2B9] sm:flex-row">
          <p className="flex items-center gap-1.5">
            <span>© 2027 RSAGENCY Tools. Made for everyday creation</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#F5B629]"
              fill="currentColor"
            >
              <path d="M12 21s-7.5-4.9-9.6-9.5C.8 8 2.8 4.5 6.4 4.5c2 0 3.7 1.1 4.6 2.6.9-1.5 2.6-2.6 4.6-2.6 3.6 0 5.6 3.5 4 7-2.1 4.6-9.6 9.5-9.6 9.5Z" />
            </svg>
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[#DCD2B9]/80">
            <a
              href="/privacy-policy"
              onClick={handleLink('/privacy-policy')}
              className="transition-colors hover:text-[#F5B629]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={handleLink('/terms')}
              className="transition-colors hover:text-[#F5B629]"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
