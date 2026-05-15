import { motion } from 'framer-motion';
import { BookOpenCheck, GraduationCap, Handshake, MessageSquareText } from 'lucide-react';
import { mentorshipTracks } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../utils/animations';
import { SectionHeading } from '../ui/SectionHeading';

const outcomes = [
  'Learners build practical confidence with AWS core services, cloud architecture, Docker, Terraform, Jenkins, and GitHub Actions.',
  'Internal engineers receive structured DevOps guidance through knowledge-sharing sessions and direct coaching.',
  'Teams connect training to real delivery through hands-on labs, Q&A, and production-minded use cases.'
];

const icons = [GraduationCap, MessageSquareText, Handshake];

export function Mentorship() {
  return (
    <section id="mentorship" className="border-y border-white/10 bg-graphite/50 py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Training & mentorship"
          title="Helping engineers grow into confident cloud and DevOps practitioners."
          description="David has delivered recorded AWS course content, live Cloud DevOps Bootcamp cohorts, internal DevOps knowledge sharing, and direct coaching for engineers across technical and career development."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.86fr]">
          <motion.div
            className="grid gap-5 md:grid-cols-3 lg:grid-cols-1"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {mentorshipTracks.map((track, index) => {
              const Icon = icons[index];
              return (
                <motion.article key={track.title} variants={fadeUp} className="rounded-lg border border-white/10 bg-night/75 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-amber-signal/30 bg-amber-signal/10 text-amber-signal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{track.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{track.description}</p>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.div
            className="glass-border rounded-lg p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-cyan-glow/25 bg-cyan-glow/10 text-cyan-glow">
                <BookOpenCheck className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase text-cyan-glow">Enablement model</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">From training to operating standards</h3>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {outcomes.map((outcome, index) => (
                <div key={outcome} className="flex gap-4 border-t border-white/10 pt-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-glow/25 bg-emerald-glow/10 text-sm font-bold text-emerald-glow">
                    {index + 1}
                  </span>
                  <p className="leading-7 text-slate-300">{outcome}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-7 text-slate-400">
                Ideal for teams that need practical AWS and DevOps upskilling, hands-on labs, production-minded examples, and a technical lead who
                can bridge architecture, implementation, and enablement.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
