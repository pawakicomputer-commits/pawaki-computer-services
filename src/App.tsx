import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeProvider, useTheme } from 'next-themes';
import { Phone, Mail, MapPin, ArrowUpRight, Shield, Star, Quote, Sun, Moon, Facebook, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import QuoteEstimator from './components/QuoteEstimator';
import TicketTracker from './components/TicketTracker';
import { testimonials } from './data/servicesData';
import { BRAND_NAME, BRAND_SHORT, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_ADDRESS, CURRENT_YEAR, SOCIAL_LINKS } from './constants';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="fixed bottom-24 right-6 z-50 w-11 h-11 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:scale-105 active:scale-95 transition-all"
      aria-label="Toggle theme"
    >
      <Sun className="w-4.5 h-4.5 hidden dark:block" />
      <Moon className="w-4.5 h-4.5 block dark:hidden" />
    </button>
  );
}

function FloatingWhatsApp() {
  return (
    <motion.a
      href={SOCIAL_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/30 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute inset-0 rounded-full animate-ping bg-emerald-500/30" />
    </motion.a>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-950" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/50 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
            <Star className="w-3 h-3 text-amber-400" /> Client Success
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-white">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Industry Leaders</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-6"
            >
              <Quote className="w-6 h-6 text-cyan-500/40 mb-3" />
              <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-4">{t.content}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-zinc-900 dark:text-white text-sm font-medium">{t.name}</p>
                  <p className="text-zinc-500 dark:text-zinc-500 text-xs">{t.role}, {t.company}</p>
                </div>
              </div>
              <div className="flex gap-1 mt-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 dark:bg-cyan-500/3 rounded-full blur-[128px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/50 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
              <Phone className="w-3 h-3 text-cyan-500" /> Get in Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-zinc-900 dark:text-white mb-4">
              Let's Build Something{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Amazing</span>
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-md">
              Ready to upgrade your IT infrastructure? Our team is standing by to discuss your project and provide a tailored solution.
            </p>
            <div className="space-y-4">
              {[
                { icon: Phone, label: CONTACT_PHONE, href: `tel:${CONTACT_PHONE}` },
                { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
                { icon: MapPin, label: CONTACT_ADDRESS, href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/50 flex items-center justify-center group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10 transition-all">
                    <item.icon className="w-4 h-4 text-cyan-500" />
                  </div>
                  <span className="text-sm">{item.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-400 dark:text-zinc-600 group-hover:text-cyan-500 transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-6">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const data = {
                  name: (form.elements.namedItem('name') as HTMLInputElement).value,
                  email: (form.elements.namedItem('email') as HTMLInputElement).value,
                  message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
                };
                const existing = JSON.parse(localStorage.getItem('pawaki_messages') || '[]');
                existing.push({ ...data, createdAt: new Date().toISOString() });
                localStorage.setItem('pawaki_messages', JSON.stringify(existing));
                form.reset();
                toast.success('Message sent! We will get back to you within 24 hours.');
              }}
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Name</label>
                  <input
                    name="name"
                    required
                    className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white px-4 py-3 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white px-4 py-3 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white px-4 py-3 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-white rounded-full"
              >
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socialLinks = [
    { icon: Facebook, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
    { icon: MessageCircle, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp' },
  ];
  return (
    <footer className="relative border-t border-zinc-200 dark:border-zinc-800/50 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
                {BRAND_SHORT}
                <span className="text-cyan-500">Tech</span>
              </span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-500 text-sm max-w-sm">
              Enterprise-grade IT solutions — custom software, secure networking, hardware support, and 24/7 rapid response for businesses worldwide.
            </p>
          </div>
          <div>
            <h4 className="text-zinc-900 dark:text-white text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2.5">
              {['Software Solutions', 'Networking', 'Hardware Support', '24/7 Support'].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 text-sm transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-900 dark:text-white text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Careers', 'Privacy Policy', 'Terms of Service'].map((s) => (
                <li key={s}>
                  <a href="#" className="text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 text-sm transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-200 dark:border-zinc-800/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-400 dark:text-zinc-600 text-xs">&copy; {CURRENT_YEAR} {BRAND_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-zinc-400 dark:text-zinc-600 hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
            <span className="w-px h-4 bg-zinc-200 dark:bg-zinc-800 mx-1" />
            <span className="text-zinc-400 dark:text-zinc-600 text-xs">ISO 27001 Certified</span>
            <span className="text-zinc-300 dark:text-zinc-700 text-xs">·</span>
            <span className="text-zinc-400 dark:text-zinc-600 text-xs">SOC 2 Compliant</span>
            <span className="text-zinc-300 dark:text-zinc-700 text-xs">·</span>
            <span className="text-zinc-400 dark:text-zinc-600 text-xs">99.99% Uptime SLA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function AppContent() {
  const { theme } = useTheme();

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Toaster position="top-right" richColors closeButton />
      <Header />
      <main>
        <Hero />
        <ServicesGrid />
        <QuoteEstimator />
        <TestimonialsSection />
        <TicketTracker />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ThemeToggle />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <AppContent />
    </ThemeProvider>
  );
}