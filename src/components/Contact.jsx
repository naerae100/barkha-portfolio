import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, MapPin, Github, Linkedin, Send, Check, Sparkles } from 'lucide-react';
import Section from './Section';
import Magnetic from './Magnetic';
import { profile } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <Section
      id="contact"
      label="Get in Touch"
      title={
        <>
          Open to New<br /><span className="mark text-orange">Opportunities.</span>
        </>
      }
      kicker="Currently seeking roles in Data Analytics, Business Intelligence, and Health Data Science in Sydney or remote. I welcome professional inquiries and collaborations."
    >
      <div className="grid md:grid-cols-12 gap-5">
        {/* Big email card with magnetic CTA — full width */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card card-orange card-hover md:col-span-12 group"
        >
          <a href={`mailto:${profile.email}`} className="block">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="eyebrow text-ink mb-3 block">Direct Contact</span>
                <div className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tightest leading-none break-all">
                  {profile.email}
                </div>
              </div>
              <Magnetic strength={26}>
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-ink text-cream border-2 border-ink flex items-center justify-center group-hover:bg-paper group-hover:text-ink transition-colors">
                  <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </Magnetic>
            </div>
          </a>
        </motion.div>

        {/* Phone card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="card card-mint card-hover md:col-span-4"
        >
          <div className="w-11 h-11 rounded-full bg-paper border-2 border-ink flex items-center justify-center mb-4">
            <Phone className="w-4 h-4 text-ink" />
          </div>
          <div className="eyebrow mb-2">Phone</div>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-xl font-bold">
            {profile.phone}
          </a>
        </motion.div>

        {/* Location card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card card-sun card-hover md:col-span-4"
        >
          <div className="w-11 h-11 rounded-full bg-paper border-2 border-ink flex items-center justify-center mb-4">
            <MapPin className="w-4 h-4 text-ink" />
          </div>
          <div className="eyebrow mb-2">Location</div>
          <div className="text-xl font-bold">{profile.location}</div>
        </motion.div>

        {/* Social card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="card card-blue card-hover md:col-span-4"
        >
          <div className="w-11 h-11 rounded-full bg-paper border-2 border-ink flex items-center justify-center mb-4">
            <Sparkles className="w-4 h-4 text-ink" />
          </div>
          <div className="eyebrow mb-2 text-cream">Professional Networks</div>
          <div className="flex flex-wrap gap-2">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="pill bg-cream text-ink">
              <Linkedin className="w-3 h-3" /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card card-cream md:col-span-12"
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="sticker">Have a question?</span>
          </div>
          <form onSubmit={submit} className="grid md:grid-cols-12 gap-5">
            <div className="md:col-span-6">
              <label className="eyebrow block mb-2">Name</label>
              <input
                type="text" required value={form.name} onChange={handle('name')}
                placeholder="Jane Doe"
                className="w-full bg-paper border-2 border-ink rounded-2xl px-4 py-3 placeholder-ink-off focus:outline-none focus:border-orange transition-colors font-medium"
              />
            </div>
            <div className="md:col-span-6">
              <label className="eyebrow block mb-2">Email</label>
              <input
                type="email" required value={form.email} onChange={handle('email')}
                placeholder="jane@company.com"
                className="w-full bg-paper border-2 border-ink rounded-2xl px-4 py-3 placeholder-ink-off focus:outline-none focus:border-orange transition-colors font-medium"
              />
            </div>
            <div className="md:col-span-12">
              <label className="eyebrow block mb-2">Message</label>
              <textarea
                required rows={4} value={form.message} onChange={handle('message')}
                placeholder="Tell me about the role, project, or question…"
                className="w-full bg-paper border-2 border-ink rounded-2xl px-4 py-3 placeholder-ink-off focus:outline-none focus:border-orange transition-colors resize-none font-medium"
              />
            </div>
            <div className="md:col-span-12">
              <button type="submit" className="btn-primary group">
                {sent ? <>Sent <Check className="w-4 h-4" /></> : <>Send message <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></>}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
