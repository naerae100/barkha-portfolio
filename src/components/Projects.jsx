import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import Section from './Section';
import { projects } from '../data/content';
import { useTilt } from '../lib/useMouse';
import EcommerceChart from './charts/EcommerceChart';
import MarketingChart from './charts/MarketingChart';
import InequalityChart from './charts/InequalityChart';
import FinanceChart from './charts/FinanceChart';
import SupplyChainChart from './charts/SupplyChainChart';
import SaasChart from './charts/SaasChart';

const chartMap = {
  ecommerce: EcommerceChart,
  marketing: MarketingChart,
  inequality: InequalityChart,
  finance: FinanceChart,
  supplychain: SupplyChainChart,
  saas: SaasChart,
};

const cardStyles = ['card-orange', 'card-blue', 'card-mint', 'card-sun', 'card-pink', 'card-cream'];

function ProjectCard({ project, index, onOpen }) {
  const tilt = useTilt(7);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        {...tilt}
        className={`card ${cardStyles[index]} h-full flex flex-col`}
      >
        <div className="flex items-start justify-between mb-5">
          <span className="eyebrow opacity-70">/{String(index + 1).padStart(2, '0')}</span>
          <span className="text-xs font-mono opacity-70">{project.stack[0]}</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold tracking-tightest leading-[1.05] mb-4">
          {project.title}
        </h3>

        <p className="text-[15px] leading-relaxed mb-6 opacity-90">{project.short}</p>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-paper/50 border-2 border-ink rounded-2xl p-3 text-center">
              <div className="text-xl font-bold tabular-nums leading-none text-ink">{m.value}</div>
              <div className="text-[10px] mt-1.5 leading-tight text-ink-dim font-medium">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="pill text-[11px]">{s}</span>
          ))}
        </div>

        <button
          onClick={onOpen}
          className="mt-auto w-full bg-ink text-cream rounded-full py-3 font-semibold text-sm border-2 border-ink hover:bg-paper hover:text-ink transition-colors flex items-center justify-center gap-2 group"
        >
          Open project
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </motion.div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  const Chart = chartMap[project.id];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8 overflow-y-auto"
      style={{
        background: 'rgba(26, 22, 18, 0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <motion.div
        initial={{ y: 30, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="border-2 border-ink rounded-[28px] w-full max-w-6xl max-h-[90vh] overflow-y-auto p-6 md:p-10 my-auto relative"
        style={{
          background: '#ffffff',
          backgroundColor: '#ffffff',
          color: '#1a1612',
          colorScheme: 'light',
          boxShadow: '12px 12px 0 0 #1a1612',
          isolation: 'isolate',
        }}
      >
        <div className="flex items-start justify-between mb-8">
          <div>
            <span className="sticker mb-3">Interactive Visualization</span>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tightest leading-[1.05] mt-3">
              {project.title}
            </h3>
            <p className="mt-3 text-ink-dim max-w-2xl">{project.short}</p>
          </div>
          <button
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-paper border-2 border-ink flex items-center justify-center hover:bg-orange transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <div
              className="border-2 border-ink rounded-2xl p-5 md:p-7"
              style={{ background: '#fcf6ec' }}
            >
              <Chart />
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="eyebrow mb-2">Business Impact</div>
              <p className="text-ink leading-relaxed text-sm">{project.impact}</p>
            </div>
            <div>
              <div className="eyebrow mb-2">Methodology</div>
              <p className="text-ink-dim leading-relaxed text-sm">{project.method}</p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="border-2 border-ink rounded-2xl p-3 text-center"
                  style={{ background: '#fcf6ec' }}
                >
                  <div className="text-base font-bold tabular-nums">{m.value}</div>
                  <div className="text-[10px] text-ink-mute mt-1 leading-tight">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t-2 border-ink/10">
              <div className="eyebrow mb-2">Stack</div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span key={s} className="pill">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const open = projects.find((p) => p.id === openId);

  return (
    <Section
      id="work"
      label="Project Portfolio"
      title={
        <>
          Featured Projects &<br />
          <span className="mark text-orange">Interactive Case Studies.</span>
        </>
      }
      kicker="Explore detailed case studies encompassing methodologies, interactive data visualizations, and measurable business outcomes."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => setOpenId(p.id)} />
        ))}
      </div>

      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpenId(null)} />}
      </AnimatePresence>
    </Section>
  );
}
