import { motion } from 'framer-motion';
import { Code2, BarChart3, Brain, Wrench } from 'lucide-react';
import Section from './Section';
import { skillGroups } from '../data/content';
import { useTilt } from '../lib/useMouse';

const groupStyle = [
  { icon: Code2,     bg: 'card-cream' },
  { icon: BarChart3, bg: 'card-mint' },
  { icon: Brain,     bg: 'card-sun' },
  { icon: Wrench,    bg: 'card-pink' },
];

function SkillCard({ group, gi }) {
  const style = groupStyle[gi];
  const Icon = style.icon;
  const tilt = useTilt(5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: gi * 0.05 }}
      style={{ perspective: 1200 }}
    >
      <motion.div {...tilt} className={`card ${style.bg}`}>
        <div className="flex items-center justify-between mb-7">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-paper border-2 border-ink flex items-center justify-center">
              <Icon className="w-5 h-5 text-ink" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tightest">{group.title}</h3>
          </div>
          <span className="text-xs font-mono opacity-60">0{gi + 1}/04</span>
        </div>

          <div className="flex flex-col gap-3">
            {group.skills.map((skill, si) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: gi * 0.05 + si * 0.04 }}
                className="bg-paper/40 p-3.5 rounded-xl border-2 border-ink flex flex-col gap-1"
              >
                <div className="font-semibold text-ink">{skill.name}</div>
                <div className="text-sm text-ink-dim leading-snug">{skill.note}</div>
              </motion.div>
            ))}
          </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <Section
      id="stack"
      label="Technical Capabilities"
      title={
        <>
          Technologies, Methodologies,<br />
          and <span className="mark text-orange">Analytical Tools.</span>
        </>
      }
      kicker="A comprehensive technology stack leveraged across the entire data lifecycle—from data engineering and statistical modeling to business intelligence."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {skillGroups.map((group, gi) => (
          <SkillCard key={group.title} group={group} gi={gi} />
        ))}
      </div>
    </Section>
  );
}
