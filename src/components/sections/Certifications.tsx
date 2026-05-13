import { motion } from 'framer-motion';
import { Award, BadgeCheck, CloudLightning } from 'lucide-react';
import { certifications } from '../../data/portfolio';
import type { Certification } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../utils/animations';
import { SectionHeading } from '../ui/SectionHeading';

function badgeAccent(accent: Certification['accent']) {
  return {
    cyan: 'border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow',
    emerald: 'border-emerald-glow/30 bg-emerald-glow/10 text-emerald-glow',
    amber: 'border-amber-signal/30 bg-amber-signal/10 text-amber-signal'
  }[accent];
}

export function Certifications() {
  return (
    <section id="certifications" className="border-y border-white/10 bg-graphite/50 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Credible cloud and infrastructure credentials backed by real delivery."
          description="Certifications are used here as trust signals, not decoration. The portfolio positions them alongside migration, platform, security, and mentoring experience."
          align="center"
        />

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {certifications.map((certification) => (
            <motion.article
              key={certification.name}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-night/75 p-6 text-center shadow-card"
            >
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-lg border ${badgeAccent(certification.accent)}`}>
                {certification.name.includes('Community') ? <CloudLightning className="h-8 w-8" /> : <Award className="h-8 w-8" />}
              </div>
              <h3 className="mt-6 text-lg font-semibold leading-7 text-white">{certification.name}</h3>
              <p className="mt-3 text-sm text-slate-400">{certification.issuer}</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">
                <BadgeCheck className="h-4 w-4 text-emerald-glow" />
                {certification.status}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
