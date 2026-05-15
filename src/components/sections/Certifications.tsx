import { motion } from 'framer-motion';
import { Award, BadgeCheck, CloudLightning, ExternalLink } from 'lucide-react';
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

function CertificationCard({ certification }: { certification: Certification }) {
  const isRecognition = certification.category === 'Recognition';

  return (
    <motion.article
      key={certification.name}
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="relative overflow-hidden rounded-lg border border-white/10 bg-night/75 p-6 text-center shadow-card"
    >
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-lg border ${badgeAccent(certification.accent)}`}>
        {isRecognition ? <CloudLightning className="h-8 w-8" /> : <Award className="h-8 w-8" />}
      </div>
      <h3 className="mt-6 text-lg font-semibold leading-7 text-white">{certification.name}</h3>
      <p className="mt-3 text-sm text-slate-400">{certification.issuer}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">
          <BadgeCheck className="h-4 w-4 text-emerald-glow" />
          {certification.category}
        </span>
        {certification.date ? (
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">
            {certification.date}
          </span>
        ) : null}
      </div>
      {certification.verificationUrl ? (
        <a
          href={certification.verificationUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center justify-center gap-2 text-xs font-semibold text-cyan-glow transition hover:text-white"
        >
          Verify credential
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      ) : null}
    </motion.article>
  );
}

export function Certifications() {
  const certificationItems = certifications.filter((certification) => certification.category !== 'Recognition');
  const recognitionItems = certifications.filter((certification) => certification.category === 'Recognition');

  return (
    <section id="certifications" className="border-y border-white/10 bg-graphite/50 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="10 cloud, DevOps, Terraform, FinOps, and architecture credentials."
          description="The certifications reinforce hands-on delivery across AWS, GCP, Terraform, FinOps, technical architecture, DevOps operations, and cloud engineering fundamentals."
          align="center"
        />

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {certificationItems.map((certification) => (
            <CertificationCard key={certification.name} certification={certification} />
          ))}
        </motion.div>

        {recognitionItems.length > 0 ? (
          <div className="mt-12">
            <p className="text-center text-sm font-semibold uppercase text-amber-signal">Recognition</p>
            <motion.div
              className="mx-auto mt-5 grid max-w-md gap-5"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {recognitionItems.map((recognition) => (
                <CertificationCard key={recognition.name} certification={recognition} />
              ))}
            </motion.div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
