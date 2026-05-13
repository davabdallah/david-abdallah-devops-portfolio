import { motion } from 'framer-motion';
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Cpu, Target } from 'lucide-react';
import { featuredProjects } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../utils/animations';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured projects"
            title="High-impact programs across platform modernization, security, reliability, and cloud economics."
            description="Each project is framed around the real consulting questions clients and hiring teams care about: what was broken, how it was solved, how it was architected, and what changed for the business."
          />
          <div className="rounded-lg border border-emerald-glow/20 bg-emerald-glow/10 p-5 text-sm leading-6 text-emerald-100 lg:max-w-xs">
            <span className="font-semibold text-emerald-glow">Delivery pattern:</span> diagnose, stabilize, automate, harden, document,
            mentor, and hand over with clear ownership.
          </div>
        </div>

        <motion.div
          className="mt-14 grid gap-6 xl:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-panel/80 p-6 shadow-card"
            >
              <div className="absolute right-0 top-0 h-28 w-28 border-l border-b border-cyan-glow/10 bg-cyan-glow/[0.035]" />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-glow/25 bg-cyan-glow/10 text-cyan-glow">
                    <BriefcaseBusiness className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-night/50 px-3 py-1 text-xs font-semibold text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{project.summary}</p>

                <div className="mt-6 grid gap-5">
                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-amber-signal">
                      <Target className="h-4 w-4" />
                      Problem
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.problem}</p>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-glow">
                      <CheckCircle2 className="h-4 w-4" />
                      Solution
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.solution}</p>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-cyan-glow">
                      <Cpu className="h-4 w-4" />
                      Architecture highlights
                    </div>
                    <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-400">
                      {project.architecture.map((item) => (
                        <li key={item} className="flex gap-2">
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-cyan-glow" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <p className="text-sm font-semibold text-white">Business impact</p>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.impact}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {project.technologies.map((technology) => (
                    <Badge key={technology}>{technology}</Badge>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
