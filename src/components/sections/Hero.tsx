import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { heroMetrics, siteConfig } from '../../data/portfolio';
import { fadeUp, staggerContainer } from '../../utils/animations';
import { ButtonLink } from '../ui/ButtonLink';
import { CloudScene } from '../ui/CloudScene';
import { PlatformDiagram } from '../ui/PlatformDiagram';

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[92svh] items-center overflow-hidden pb-16 pt-32 sm:pb-20 lg:pt-36">
      <CloudScene />

      <div className="section-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-cyan-glow/25 bg-cyan-glow/10 px-4 py-2 text-sm font-semibold text-cyan-glow">
            <ShieldCheck className="h-4 w-4" />
            Enterprise cloud platforms, DevSecOps, and resilient infrastructure
          </motion.div>

          <motion.h1 variants={fadeUp} className="mt-8 max-w-5xl font-display text-5xl font-semibold text-balance text-white sm:text-6xl lg:text-7xl">
            David Abdallah
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-5 max-w-3xl text-xl font-semibold text-cyan-glow sm:text-2xl">
            Senior Cloud & DevOps Technical Lead
          </motion.p>

          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            I help organizations design, secure, automate, and operate cloud platforms that engineering teams can trust. AWS, GCP,
            Terraform, Kubernetes, CI/CD, cloud security, observability, and FinOps delivered with production discipline.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#projects" variant="primary">
              View featured work
            </ButtonLink>
            <ButtonLink href={siteConfig.cvUrl} download icon={<Download className="h-4 w-4" />}>
              Download CV
            </ButtonLink>
            <ButtonLink href={`mailto:${siteConfig.email}`} icon={<Mail className="h-4 w-4" />}>
              Start a conversation
            </ButtonLink>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-glow/50 hover:text-cyan-glow"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-emerald-glow/50 hover:text-emerald-glow"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid gap-3 sm:grid-cols-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.035] p-4 backdrop-blur">
                <p className="font-display text-3xl font-semibold text-white">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <PlatformDiagram />
        </motion.div>
      </div>
    </section>
  );
}
