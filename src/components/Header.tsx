import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, Phone, Clock, Info, Facebook, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { BRAND_SHORT, CONTACT_PHONE, SOCIAL_LINKS } from '../constants';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Support', href: '#tickets' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState<'online' | 'busy'>('online');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    const interval = setInterval(() => {
      setLiveStatus(['online', 'online', 'online', 'busy'][Math.floor(Math.random() * 4)] as typeof liveStatus);
    }, 8000);
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(interval); };
  }, []);

  const statusColors = { online: 'bg-emerald-400', busy: 'bg-amber-400' };

  return (
    <>
      {/* Marquee Banner */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-9 bg-gradient-to-r from-cyan-600 via-blue-600 to-emerald-600 overflow-hidden border-b border-cyan-400/20">
        <div className="animate-marquee flex items-center h-full whitespace-nowrap">
          <span className="inline-flex items-center gap-2 mx-4 text-xs font-bold text-white tracking-wide">
            <Info className="w-3.5 h-3.5 text-cyan-200" />
            PAWAKI COMPUTER SERVICES — Fast & Reliable IT Support
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Custom Software Solutions
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Hardware Diagnostics & Repair
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            LAN/WAN Networking
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            24/7 Urgent Assistance
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Call: +254 115 494 515
          </span>
          {/* Duplicate for seamless loop */}
          <span className="inline-flex items-center gap-2 mx-4 text-xs font-bold text-white tracking-wide">
            <Info className="w-3.5 h-3.5 text-cyan-200" />
            PAWAKI COMPUTER SERVICES — Fast & Reliable IT Support
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Custom Software Solutions
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Hardware Diagnostics & Repair
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            LAN/WAN Networking
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            24/7 Urgent Assistance
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
            Call: +254 115 494 515
          </span>
        </div>
      </div>

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-9 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/50'
            : 'bg-transparent'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
              {BRAND_SHORT}<span className="text-cyan-500">Tech</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
              >
                {link.label}
              </a>
            ))}
            {/* Social Icons */}
            <div className="hidden md:flex items-center gap-1 ml-4">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            {/* Live Status - 24/7 */}
            <div className="ml-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span className="text-zinc-500 dark:text-zinc-400">24/7</span>
              <span className={`w-1.5 h-1.5 rounded-full ${statusColors[liveStatus]} animate-pulse`} />
            </div>
            {/* Emergency */}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="ml-3 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white text-sm font-medium transition-all active:scale-95"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Emergency</span>
            </a>
            {/* CTA */}
            <Button
              size="sm"
              className="ml-3 bg-cyan-500 hover:bg-cyan-400 text-white font-medium rounded-full px-5"
              onClick={() => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Quote
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white dark:bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/50"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 pt-3">
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-rose-500 text-white text-sm font-medium"
                >
                  <Phone className="w-4 h-4" /> Emergency
                </a>
                <Button
                  className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-white font-medium rounded-full"
                  onClick={() => { setMobileOpen(false); document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' }); }}
                >
                  Get Quote
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}