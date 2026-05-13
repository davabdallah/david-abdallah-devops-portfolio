import { Github, Linkedin, Mail } from 'lucide-react';
import { navItems, siteConfig } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite/70 py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-white">{siteConfig.name}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Senior Cloud & DevOps Technical Lead focused on secure platforms, reliable delivery, and operational excellence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-white/[0.04] text-slate-300 transition hover:border-cyan-glow/50 hover:text-cyan-glow"
            aria-label="Send an email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-white/[0.04] text-slate-300 transition hover:border-cyan-glow/50 hover:text-cyan-glow"
            aria-label="Open GitHub profile"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-white/[0.04] text-slate-300 transition hover:border-cyan-glow/50 hover:text-cyan-glow"
            aria-label="Open LinkedIn profile"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="section-shell mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Built with React, Vite, TailwindCSS, and Framer Motion.</p>
        <div className="flex flex-wrap gap-3">
          {navItems.slice(1, 5).map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-slate-200">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
