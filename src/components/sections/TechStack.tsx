import { motion } from 'framer-motion';
import { Boxes, CircleDot } from 'lucide-react';
import { technologyGroups } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../utils/animations';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

export function TechStack() {
  return (
    <section id="stack" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Technical stack"
          title="A practical toolchain for modern cloud operations and platform delivery."
          description="The stack reflects David's hands-on work across AWS, GCP, containers, CI/CD, Terraform, DevSecOps, monitoring, collaboration platforms, and enterprise infrastructure operations."
        />

        <motion.div
          className="mt-14 grid gap-5 lg:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {technologyGroups.map((group, index) => (
            <motion.article
              key={group.title}
              variants={fadeUp}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-panel/70 p-6"
            >
              <div className="absolute right-5 top-5 text-white/5">
                <Boxes className="h-16 w-16" />
              </div>
              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-emerald-glow/25 bg-emerald-glow/10 text-emerald-glow">
                  <CircleDot className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                    <span className="text-xs font-semibold text-slate-500">Layer {index + 1}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item, itemIndex) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: itemIndex * 0.03 }}
                      >
                        <Badge tone={itemIndex % 3 === 0 ? 'cyan' : itemIndex % 3 === 1 ? 'emerald' : 'slate'}>{item}</Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
