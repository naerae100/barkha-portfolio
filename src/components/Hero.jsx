import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';
import DashboardIllustration from './DashboardIllustration';

const word = {
  hidden: { y: '110%' },
  visible: { y: 0, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
};
function Mask({ children, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden align-bottom leading-[0.95]">
      <motion.span
        variants={word}
        initial="hidden"
        animate="visible"
        transition={{ delay }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const y = useTransform(scrollY, [0, 500], [0, 60]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col px-6 md:px-12 pt-32 pb-16 overflow-hidden"
    >
      <motion.div style={{ opacity, y }} className="relative z-10 max-w-[1400px] w-full mx-auto flex-1 flex items-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* LEFT — text */}
          <div className="lg:col-span-7">

            {/* Hi line */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-ink-dim mb-3"
            >
              Hi, I'm
            </motion.div>

            {/* Name — HUGE */}
            <h1 className="font-bold leading-[0.88] tracking-tightest text-[16vw] md:text-[12vw] lg:text-[10vw]">
              <Mask delay={0.3}>Barkha</Mask>
            </h1>
            <h1 className="font-bold leading-[0.88] tracking-tightest text-[16vw] md:text-[12vw] lg:text-[10vw]">
              <Mask delay={0.45}><span className="text-orange">Pandey.</span></Mask>
            </h1>

            {/* Role pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-8 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-paper border-2 border-ink"
            >
              <span className="w-2 h-2 rounded-full bg-blue" />
              <span className="text-sm md:text-base font-semibold">
                Data Analyst · Sydney
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
              className="mt-7 text-base md:text-lg text-ink-dim leading-relaxed max-w-xl"
            >
              Translating complex data into strategic,{' '}
              <span className="highlight text-orange">actionable insights</span> through
              advanced analytics, machine learning, and robust data visualization.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={14}>
                <a href="#work" className="btn-orange group">
                  See my work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Magnetic>
              <Magnetic strength={14}>
                <a href="#contact" className="btn-ghost">
                  Say hello
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* RIGHT — animated SVG dashboard */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <DashboardIllustration />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Two-row marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-0 inset-x-0 overflow-hidden border-t-2 border-ink/10 bg-cream2/60"
      >
        <div className="marquee-track py-3">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-8 shrink-0 pr-8">
              {['Python', 'SQL', 'Power BI', 'XGBoost', 'Prophet', 'R Shiny', 'SHAP', 'Tableau', 'Streamlit', 'Pandas', 'Scikit-learn'].map((s) => (
                <span key={s} className="flex items-center gap-3 text-base font-semibold text-ink shrink-0">
                  {s}
                  <span className="text-orange">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
