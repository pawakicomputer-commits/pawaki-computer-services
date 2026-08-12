import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Shield, Activity, Gauge, ArrowRight, Wifi, Code, Cpu } from 'lucide-react';
import { Button } from '../components/ui/button';
import { BRAND_NAME, BRAND_DESCRIPTION } from '../constants';
import type { DiagnosticStatus } from '../types';

const initialDiag: DiagnosticStatus = {
  uptime: 99.99,
  latency: 12,
  activeShield: true,
  activeConnections: 847,
  lastScan: 'Just now',
};

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplay((prev) => {
        const diff = value - prev;
        return prev + Math.sign(diff) * Math.max(1, Math.abs(diff) * 0.1);
      });
    }, 50);
    return () => clearInterval(interval);
  }, [value]);
  return <span>{display.toFixed(2)}{suffix}</span>;
}

function DiagnosticWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative mt-8 md:mt-0"
    >
      <div className="relative bg-white dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-5 overflow-hidden max-w-sm mx-auto">
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <Activity className="w-3 h-3 text-cyan-500" />
              System Diagnostics
            </div>
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 dark:text-emerald-400 text-[10px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] mb-1">
                <Gauge className="w-3 h-3" /> Uptime
              </div>
              <div className="text-lg font-bold text-emerald-500 dark:text-emerald-400">
                <AnimatedNumber value={99.99} suffix="%" />
              </div>
            </div>
            <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] mb-1">
                <Wifi className="w-3 h-3" /> Latency
              </div>
              <div className="text-lg font-bold text-cyan-500 dark:text-cyan-400">
                <AnimatedNumber value={12} suffix="ms" />
              </div>
            </div>
            <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] mb-1">
                <Shield className="w-3 h-3" /> Shield
              </div>
              <div className="text-lg font-bold text-emerald-500 dark:text-emerald-400">Active</div>
            </div>
            <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-zinc-500 text-[10px] mb-1">
                <Cpu className="w-3 h-3" /> Connections
              </div>
              <div className="text-lg font-bold text-cyan-500 dark:text-cyan-400">847</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-600">
            <span>Last scan: {initialDiag.lastScan}</span>
            <span className="font-mono">All systems nominal</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-950">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="pt-8 md:pt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800/50 text-xs text-zinc-500 dark:text-zinc-400 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Trusted by 200+ businesses
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none text-zinc-900 dark:text-white"
            >
              {BRAND_NAME}{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Software, Networking
              </span>
              <br />
              & Hardware Infrastructure
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl"
            >
              {BRAND_DESCRIPTION}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-cyan-500 hover:bg-cyan-400 text-white font-medium rounded-full px-8 h-12 text-base"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 rounded-full px-8 h-12 text-base"
                onClick={() => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Estimate Cost
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 flex items-center gap-6 text-xs text-zinc-400 dark:text-zinc-600"
            >
              <div className="flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-500" />
                <span>12+ yrs experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-500" />
                <span>ISO 27001 certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-500" />
                <span>99.99% uptime SLA</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Diagnostic Widget */}
          <div className="hidden lg:flex items-center justify-center">
            <DiagnosticWidget />
          </div>
        </div>

        {/* Mobile diagnostic */}
        <div className="lg:hidden flex justify-center mt-8">
          <DiagnosticWidget />
        </div>
      </div>
    </section>
  );
}