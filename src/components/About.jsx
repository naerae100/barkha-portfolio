import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { GraduationCap, FlaskConical, BarChart3 } from 'lucide-react';
import Section from './Section';
import { stats, education, profile } from '../data/content';

function AnimatedNumber({ value, suffix = '', display }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || display) return;
    const duration = 1500;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, display]);

  return (
    <span ref={ref} className={`font-bold tracking-tightest tabular-nums leading-none ${display?.length > 10 ? 'text-2xl md:text-3xl leading-tight' : 'text-5xl md:text-6xl'}`}>
      {display ? display : n}{!display && <span>{suffix}</span>}
    </span>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      label="About me"
      title={
        <>
          Bridging the gap between<br />complex datasets and<br /><span className="mark text-orange">strategic decisions.</span>
        </>
      }
    >
      {/* Bento grid */}
      <div className="grid md:grid-cols-12 auto-rows-auto gap-5">

        {/* Avatar / portrait card — LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card card-orange card-hover md:col-span-4 flex flex-col justify-between min-h-[300px]"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="dot-live" />
              <span className="eyebrow text-ink">Available · Sydney</span>
            </div>
          </div>
          <div>
            <div className="font-serif italic text-[16vw] md:text-[10vw] lg:text-[7vw] text-ink leading-none mb-2">B.</div>
            <div className="text-2xl font-bold tracking-tight">Hi, I'm Barkha</div>
            <div className="text-ink mt-1">Data Analyst</div>
          </div>
        </motion.div>

        {/* Bio card — RIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="card card-cream card-hover md:col-span-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-orange border-2 border-ink flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-ink" />
            </div>
            <div className="eyebrow text-ink">Professional Background</div>
          </div>
          <div className="space-y-5 text-base md:text-lg leading-[1.6] text-ink-dim">
            <p>
              I bring a multidisciplinary data background spanning health, business, supply chain, and operations. My early experience at the National Centre for Disease Control (India) involved ELISA and PCR testing for viral hepatitis, where I developed strong expertise in working with complex health data, rigorous validation, and scientific analysis.
            </p>
            <p>
              My experience has expanded across business, supply chain, and operations, where I worked with different types of structured and unstructured data to understand real-world business processes and operational challenges. This broadened my perspective on how data supports logistics, inventory, reporting, performance analysis, and business decision-making, while strengthening my ability to investigate problems, identify patterns, and turn complex data into practical insights.
            </p>
            <p>
              I specialise in building end-to-end analytics solutions, predictive models, and business intelligence tools that transform diverse datasets into clear, actionable insights for better decision-making.
            </p>
          </div>
        </motion.div>

        {/* Stats — 4 colored cards */}
        {stats.map((s, i) => {
          const variants = ['card-blue', 'card-pink'];
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className={`card ${variants[i]} card-hover md:col-span-6`}
            >
              <div className="eyebrow mb-4 opacity-70">{String(i + 1).padStart(2, '0')}</div>
              <AnimatedNumber value={s.value} suffix={s.suffix} display={s.display} />
              <div className="mt-4 text-sm leading-snug font-medium opacity-90">
                {s.label}
              </div>
            </motion.div>
          );
        })}

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card card-hover md:col-span-7"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-blue border-2 border-ink flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-paper" />
            </div>
            <div className="eyebrow">Education</div>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tightest leading-tight mb-2">
            {education.degree}
          </h3>
          <p className="text-ink-dim mb-5">
            {education.school} · <span className="text-ink-mute">{education.location}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {education.coursework.map((c) => (
              <span key={c} className="pill">{c}</span>
            ))}
          </div>
        </motion.div>

        {/* Targeting card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="card card-plum card-hover md:col-span-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-mint border-2 border-ink flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-ink" />
            </div>
            <div className="eyebrow text-cream">Areas of Expertise</div>
          </div>
          <ul className="space-y-2.5">
            {profile.roles.map((r) => (
              <li key={r} className="flex items-center gap-2 text-cream font-medium">
                <span className="text-orange">→</span> {r}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
}
