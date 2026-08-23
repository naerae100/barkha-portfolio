import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { href: '#about',  label: 'About' },
  { href: '#work',   label: 'Work' },
  { href: '#stack',  label: 'Stack' },
  { href: '#career', label: 'Career' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? '#ffffff' : 'transparent',
          borderBottom: scrolled ? '2px solid #1a1612' : 'none',
          boxShadow: scrolled ? '0 6px 0 -2px rgba(26,22,18,0.05), 0 12px 28px -12px rgba(26,22,18,0.18)' : 'none',
          paddingTop: scrolled ? '14px' : '20px',
          paddingBottom: scrolled ? '14px' : '20px',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled
                ? ''
                : 'rounded-full bg-paper border-2 border-ink px-5 md:px-6 py-2.5'
            }`}
          >
            <a href="#home" className="flex items-center gap-2 group shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-orange" />
              <span className="font-bold text-[15px] tracking-tight text-ink">Barkha</span>
            </a>

            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[14px] font-medium text-ink-dim hover:text-ink hover:bg-cream2 px-3.5 py-1.5 rounded-full transition-all"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink bg-orange border-2 border-ink rounded-full px-4 py-1.5 hover:bg-sun transition-colors group shrink-0"
            >
              Contact me
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-9 h-9 flex items-center justify-center"
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 inset-x-0 h-1 bg-orange z-[60] origin-left"
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 z-40 bg-cream pt-24 px-6"
          >
            <div className="flex flex-col">
              {[...links, { href: '#contact', label: 'Contact' }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="text-4xl font-bold py-5 border-b-2 border-ink/10"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
