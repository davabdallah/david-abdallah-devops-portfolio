import { motion } from 'framer-motion';
import { Activity, CloudCog, Code2, GitBranch, ShieldCheck } from 'lucide-react';

const stages = [
  { label: 'Plan', icon: Code2, detail: 'architecture' },
  { label: 'Build', icon: GitBranch, detail: 'pipelines' },
  { label: 'Secure', icon: ShieldCheck, detail: 'guardrails' },
  { label: 'Run', icon: CloudCog, detail: 'platforms' },
  { label: 'Learn', icon: Activity, detail: 'signals' }
];

export function PlatformDiagram() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-slate-700/70 bg-night/70 p-5 shadow-card backdrop-blur-xl sm:p-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/70 to-transparent" />
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-emerald-glow">Operating model</p>
          <p className="mt-2 text-lg font-semibold text-white">Secure cloud delivery loop</p>
        </div>
        <span className="rounded-md border border-cyan-glow/25 bg-cyan-glow/10 px-3 py-1 text-xs font-bold text-cyan-glow">
          Platform-led
        </span>
      </div>

      <div className="space-y-4">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          return (
            <motion.div
              key={stage.label}
              className="relative flex items-center gap-4 rounded-lg border border-white/[0.08] bg-white/[0.035] p-4"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-glow/25 bg-cyan-glow/10 text-cyan-glow">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">{stage.label}</p>
                <p className="text-sm text-slate-400">{stage.detail}</p>
              </div>
              <motion.div
                className="h-2 w-16 rounded-full bg-gradient-to-r from-cyan-glow via-emerald-glow to-amber-signal"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.2 }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
