import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Layers3, Users } from 'lucide-react';
import { executiveHighlights, timeline } from '../../data/portfolio';
import { staggerContainer, viewport } from '../../utils/animations';
import { SectionHeading } from '../ui/SectionHeading';

const principles = [
  {
    icon: Compass,
    title: 'Business-aware architecture',
    text: 'Cloud decisions mapped to reliability, cost, risk, speed, and long-term maintainability.'
  },
  {
    icon: Layers3,
    title: 'Platform as an accelerator',
    text: 'Reusable foundations that help teams deploy safely without fighting the infrastructure.'
  },
  {
    icon: Users,
    title: 'Leadership through enablement',
    text: 'Mentoring engineers, raising standards, and building operating models teams can sustain.'
  }
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A technical lead for secure, scalable, and explainable cloud platforms."
          description="David brings more than 12 years of engineering experience across infrastructure, DevOps, cloud architecture, security, operations, and team enablement. His work is grounded in production reality: the platform must be secure, observable, automated, cost-aware, and understandable by the people who run it."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            className="glass-border rounded-lg p-6 sm:p-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="text-sm font-semibold uppercase text-emerald-glow">Professional highlights</p>
            <div className="mt-6 space-y-4">
              {executiveHighlights.map((highlight) => (
                <motion.div
                  key={highlight}
                  className="flex gap-3"
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
                  }}
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-glow" />
                  <p className="leading-7 text-slate-300">{highlight}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid gap-4">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <div key={principle.title} className="border-t border-white/10 pt-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-glow/20 bg-cyan-glow/10 text-cyan-glow">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{principle.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{principle.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-cyan-glow/0 via-cyan-glow/40 to-emerald-glow/0" />
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <motion.article
                  key={`${item.year}-${item.title}`}
                  className="relative pl-14"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                >
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-glow/35 bg-night text-xs font-bold text-cyan-glow shadow-glow">
                    {index + 1}
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] p-5">
                    <p className="text-sm font-semibold text-amber-signal">{item.year}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
