import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Terminal, Database, Network, Wifi, Activity,
  Monitor, Printer, Cpu, Clock, Headphones, Zap,
  Check, ChevronRight, ArrowRight, X
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { services, categories } from '../data/servicesData';
import type { ServiceCategory } from '../types';

const iconMap: Record<string, React.ElementType> = {
  Code, Terminal, Database, Network, Wifi, Activity,
  Monitor, Printer, Cpu, Clock, Headphones, Zap,
};

const categoryColors: Record<string, string> = {
  software: 'from-blue-500/20 to-cyan-500/10 border-blue-500/20',
  networking: 'from-violet-500/20 to-purple-500/10 border-violet-500/20',
  hardware: 'from-amber-500/20 to-orange-500/10 border-amber-500/20',
  support: 'from-emerald-500/20 to-green-500/10 border-emerald-500/20',
};

const categoryAccents: Record<string, string> = {
  software: 'text-blue-400',
  networking: 'text-violet-400',
  hardware: 'text-amber-400',
  support: 'text-emerald-400',
};

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/50 text-xs text-zinc-400 mb-4">
            What We Deliver
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Comprehensive{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              IT Services
            </span>
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            From custom software to 24/7 infrastructure support — one partner for your entire technology stack.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setExpandedId(null); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800/50 hover:border-zinc-700 hover:text-zinc-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[minmax(200px,auto)]">
          <AnimatePresence mode="wait">
            {filtered.map((service, index) => {
              const Icon = iconMap[service.icon] || Code;
              const isExpanded = expandedId === service.id;
              const colorClass = categoryColors[service.category] || 'from-zinc-800/50 to-zinc-900/50 border-zinc-800/50';
              const accentClass = categoryAccents[service.category] || 'text-cyan-400';

              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative rounded-2xl border bg-gradient-to-br ${colorClass} p-5 cursor-pointer hover:border-zinc-700/50 transition-colors ${
                    isExpanded ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                  onClick={() => setExpandedId(isExpanded ? null : service.id)}
                >
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl bg-zinc-900/80 border border-zinc-800/50 flex items-center justify-center mb-4 ${accentClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-white font-semibold text-base">{service.title}</h3>
                      <p className="text-zinc-500 text-xs mt-1">{service.description}</p>
                    </div>
                    <Badge variant="outline" className="shrink-0 border-zinc-700 text-zinc-400 text-xs">
                      From KSh {service.basePrice.toLocaleString()}
                    </Badge>
                  </div>

                  {/* Inclusions tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.inclusions.map((inc) => (
                      <span key={inc} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-900/80 border border-zinc-800/50 text-zinc-400 text-[10px]">
                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                        {inc}
                      </span>
                    ))}
                  </div>

                  {/* Expanded features */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-zinc-800/50">
                          <p className="text-xs text-zinc-500 mb-3 font-medium uppercase tracking-wider">What's included</p>
                          <ul className="space-y-2">
                            {service.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
                                <ChevronRight className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${accentClass}`} />
                                {feat}
                              </li>
                            ))}
                          </ul>
                          <Button
                            size="sm"
                            className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            Request Service
                            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Expand indicator */}
                  <div className={`absolute bottom-3 right-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                    <ChevronRight className="w-4 h-4 text-zinc-600" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}