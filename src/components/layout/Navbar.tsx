import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { navItems, siteConfig } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';
import { ButtonLink } from '../ui/ButtonLink';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const sectionIds = useMemo(() => navItems.map((item) => item.href.replace('#', '')), []);
  const activeSection = useActiveSection(sectionIds);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/78 backdrop-blur-xl">
      <nav className="section-shell flex h-20 items-center justify-between gap-4" aria-label="Primary navigation">
        <a href="#hero" className="group flex items-center gap-3" aria-label="Go to hero section">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-glow/30 bg-cyan-glow/10 text-sm font-black text-cyan-glow shadow-glow">
            DA
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-bold text-white">{siteConfig.name}</span>
            <span className="block text-xs text-slate-400">{siteConfig.role}</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition duration-300',
                  isActive ? 'bg-cyan-glow/10 text-cyan-glow' : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={siteConfig.githubUrl} variant="ghost" showExternalIcon={false} ariaLabel="Open GitHub profile" className="min-h-10 px-3 py-2">
            <Github className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={siteConfig.linkedinUrl} variant="ghost" showExternalIcon={false} ariaLabel="Open LinkedIn profile" className="min-h-10 px-3 py-2">
            <Linkedin className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={siteConfig.cvUrl} download variant="primary" icon={<Download className="h-4 w-4" />} className="min-h-10 px-4 py-2">
            CV
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-white/[0.04] text-slate-100 lg:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="border-t border-white/10 bg-night/96 px-4 pb-5 pt-3 shadow-card backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mx-auto grid max-w-md gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <ButtonLink href={siteConfig.githubUrl} variant="secondary" showExternalIcon={false} ariaLabel="Open GitHub profile" className="px-3">
                  <Github className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={siteConfig.linkedinUrl} variant="secondary" showExternalIcon={false} ariaLabel="Open LinkedIn profile" className="px-3">
                  <Linkedin className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={siteConfig.cvUrl} download variant="primary" icon={<Download className="h-4 w-4" />} className="px-3">
                  CV
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
