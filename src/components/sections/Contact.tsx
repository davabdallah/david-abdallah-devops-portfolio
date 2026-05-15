import { motion } from 'framer-motion';
import { CalendarCheck2, Download, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { siteConfig } from '../../data/portfolio';
import { ButtonLink } from '../ui/ButtonLink';
import { SectionHeading } from '../ui/SectionHeading';

const contactSignals = [
  {
    icon: CalendarCheck2,
    label: 'Engagements',
    value: 'AWS and GCP architecture, DevSecOps modernization, Terraform platforms, Kubernetes, FinOps, and team enablement'
  },
  {
    icon: MapPin,
    label: 'Availability',
    value: siteConfig.location
  },
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.email
  }
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/60 to-transparent" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Bring in a technical lead for secure cloud delivery and engineering enablement."
          description="Use this portfolio to start a conversation about AWS and GCP architecture, DevOps transformation, CI/CD modernization, Terraform, Kubernetes, security governance, observability, FinOps, or technical training."
          align="center"
        />

        <motion.div
          className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-lg border border-white/10 bg-panel/85 shadow-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-sm font-semibold uppercase text-emerald-glow">Ready for enterprise conversations</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">Cloud strategy, hands-on delivery, and team enablement.</h3>
              <p className="mt-5 leading-8 text-slate-300">
                David is positioned for senior DevOps, cloud leadership, platform engineering, consulting, and enablement engagements where
                reliability, security, cost control, and execution quality matter.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={`mailto:${siteConfig.email}`} variant="primary" icon={<Send className="h-4 w-4" />}>
                  Email David
                </ButtonLink>
                <ButtonLink href={siteConfig.cvUrl} download icon={<Download className="h-4 w-4" />}>
                  Download CV
                </ButtonLink>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={siteConfig.githubUrl} ariaLabel="Open GitHub profile" className="px-4">
                  <Github className="h-4 w-4" />
                  GitHub
                </ButtonLink>
                <ButtonLink href={siteConfig.linkedinUrl} ariaLabel="Open LinkedIn profile" className="px-4">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </ButtonLink>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="space-y-6">
                {contactSignals.map((signal) => {
                  const Icon = signal.icon;
                  return (
                    <div key={signal.label} className="flex gap-4 border-b border-white/10 pb-6 last:border-b-0 last:pb-0">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-cyan-glow/25 bg-cyan-glow/10 text-cyan-glow">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{signal.label}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-400">{signal.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
