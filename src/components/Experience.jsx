import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import Section from './Section';
import { experience } from '../data/content';
import { useTilt } from '../lib/useMouse';

const periods = ['2025 — Now', '2024 — 25', '2023 — 24'];
const dotColor = ['bg-orange', 'bg-blue', 'bg-mint', 'bg-pink'];

function ExperienceRow({ job, i }) {
  const tilt = useTilt(4);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: i * 0.05 }}
      className="grid md:grid-cols-12 gap-5 items-start"
    >
      <div className="md:col-span-2 flex items-center gap-3 md:pt-7">
        {periods[i] && (
          <div className="hidden md:block">
            <div className={`w-4 h-4 rounded-full ${dotColor[i]} border-2 border-ink`} />
          </div>
        )}
        <div className="font-mono text-sm font-semibold">{periods[i] || ''}</div>
      </div>

      <div className="md:col-span-10" style={{ perspective: 1200 }}>
        <motion.div {...tilt} className="card">
          <div className="flex items-start gap-4 mb-4">
            <div className={`w-11 h-11 rounded-full ${dotColor[i]} border-2 border-ink flex items-center justify-center shrink-0`}>
              <Briefcase className="w-4 h-4 text-ink" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold tracking-tightest leading-tight">
                {job.role}
              </h3>
              <div className="mt-1 text-sm text-ink-dim flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{job.org}</span>
                <span className="text-ink-mute">·</span>
                <span className="inline-flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
              </div>
            </div>
          </div>

          <ul className="space-y-2.5 text-[15px] text-ink-dim leading-relaxed">
            {job.bullets.map((b, j) => (
              <li key={j} className="flex gap-2.5">
                <span className="text-orange mt-1.5 shrink-0">→</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <Section
      id="career"
      label="Professional Experience"
      title={<>Career <span className="mark text-orange">Progression.</span></>}
      kicker="A diverse background spanning clinical diagnostics and operational analytics, providing a holistic perspective on data integrity and strategic implementation."
    >
      <div className="relative">
        <div className="hidden md:block absolute left-[15%] top-4 bottom-4 w-0.5 bg-ink/15" />
        <div className="space-y-5">
          {experience.map((job, i) => (
            <ExperienceRow key={job.role + job.org} job={job} i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
