import { motion } from 'framer-motion';

export default function Section({ id, label, title, kicker, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 md:py-36 px-6 md:px-12 ${className}`}>
      <div className="mx-auto max-w-[1400px]">
        {(label || title) && (
          <div className="mb-16 md:mb-24">
            {label && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full bg-paper border-2 border-ink"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                <span className="eyebrow text-ink">{label}</span>
              </motion.div>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-[10vw] md:text-[6vw] lg:text-[5vw] font-bold leading-[0.95] tracking-tightest max-w-5xl"
              >
                {title}
              </motion.h2>
            )}
            {kicker && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-8 text-ink-dim text-base md:text-lg leading-relaxed max-w-2xl"
              >
                {kicker}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
