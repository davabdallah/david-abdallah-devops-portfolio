import { motion } from 'framer-motion';

const nodes = [
  { label: 'Source', x: '8%', y: '22%' },
  { label: 'CI/CD', x: '30%', y: '42%' },
  { label: 'IaC', x: '52%', y: '26%' },
  { label: 'Cluster', x: '72%', y: '48%' },
  { label: 'Telemetry', x: '86%', y: '24%' }
];

export function CloudScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-mesh-grid opacity-55 [background-size:46px_46px]" />
      <div className="absolute inset-0 bg-radial-cyan" />
      <div className="absolute inset-0 bg-radial-emerald" />
      <div className="masked-line absolute left-0 top-[22%] h-px w-full animate-pulse-line" />
      <div className="masked-line absolute left-0 top-[58%] h-px w-full animate-pulse-line [animation-delay:1.5s]" />
      <motion.div
        className="absolute inset-x-8 top-28 h-[340px] rounded-lg border border-cyan-glow/10 bg-cyan-glow/[0.02]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute hidden items-center gap-2 rounded-full border border-white/10 bg-night/70 px-3 py-2 text-xs font-semibold text-slate-200 shadow-card backdrop-blur md:flex"
          style={{ left: node.x, top: node.y }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-glow shadow-emerald" />
          {node.label}
        </motion.div>
      ))}
    </div>
  );
}
