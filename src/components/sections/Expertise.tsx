import { motion } from 'framer-motion';
import { Cloud, GitPullRequestArrow, LockKeyhole, ServerCog } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { expertiseAreas } from '../../data/portfolio';
import type { ExpertiseArea } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../utils/animations';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap: Record<string, LucideIcon> = {
  'Cloud Platforms': Cloud,
  'Platform Engineering': ServerCog,
  'DevSecOps Delivery': LockKeyhole,
  'Production Operations': GitPullRequestArrow
};

function accentClassNames(accent: ExpertiseArea['accent']) {
  return {
    cyan: 'border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow',
    emerald: 'border-emerald-glow/30 bg-emerald-glow/10 text-emerald-glow',
    amber: 'border-amber-signal/30 bg-amber-signal/10 text-amber-signal'
  }[accent];
}

export function Expertise() {
  return (
    <section id="expertise" className="relative border-y border-white/10 bg-graphite/50 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Core expertise"
          title="Consulting-grade depth across cloud architecture, DevSecOps, and platform operations."
          description="The portfolio is structured around the work David has delivered: AWS and GCP architecture, Terraform-managed infrastructure, Kubernetes and OpenShift platforms, CI/CD, security governance, observability, FinOps, and engineer enablement."
        />

        <motion.div
          className="mt-14 grid gap-5 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {expertiseAreas.map((area) => {
            const Icon = iconMap[area.title];

            return (
              <motion.article
                key={area.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-lg border border-white/10 bg-night/70 p-6 shadow-card"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/50 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg border ${accentClassNames(area.accent)}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-400">Lead level</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{area.title}</h3>
                <p className="mt-4 leading-7 text-slate-400">{area.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {area.capabilities.map((capability) => (
                    <Badge key={capability} tone={area.accent}>
                      {capability}
                    </Badge>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
