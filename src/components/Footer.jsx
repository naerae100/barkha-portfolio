import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink py-10 px-6 md:px-12 bg-cream2">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink-dim font-medium">
        <div className="flex items-center gap-2">
          <span className="dot-live" />
          © {new Date().getFullYear()} {profile.name} · Sydney
        </div>
        <div className="font-mono text-xs">React · Framer Motion · Recharts</div>
        <a href="#home" className="font-semibold hover:text-orange transition-colors">↑ Back to top</a>
      </div>
    </footer>
  );
}
