import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, Clock, Shield, Users, Server, Phone, Mail, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { services, slaPricing, unitScale } from '../data/servicesData';

interface SelectedService {
  id: string;
  title: string;
  basePrice: number;
}

export default function QuoteEstimator() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<SelectedService[]>([]);
  const [scaleIndex, setScaleIndex] = useState(0);
  const [sla, setSla] = useState<keyof typeof slaPricing>('standard');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (s: SelectedService) => {
    setSelected((prev) =>
      prev.find((p) => p.id === s.id) ? prev.filter((p) => p.id !== s.id) : [...prev, s]
    );
  };

  const totalPrice = useMemo(() => {
    const base = selected.reduce((sum, s) => sum + s.basePrice, 0);
    const scale = unitScale[scaleIndex].multiplier;
    const slaM = slaPricing[sla].multiplier;
    return Math.round(base * scale * slaM);
  }, [selected, scaleIndex, sla]);

  const handleSubmit = () => {
    if (!name || !email) {
      toast.error('Please fill in your name and email to receive the quote.');
      return;
    }
    if (selected.length === 0) {
      toast.error('Please select at least one service.');
      return;
    }
    const quote = {
      id: `QTE-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      services: selected.map((s) => s.title),
      sla: slaPricing[sla].label,
      scale: unitScale[scaleIndex].label,
      totalPrice,
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem('techserv_quotes') || '[]');
    existing.push(quote);
    localStorage.setItem('techserv_quotes', JSON.stringify(existing));
    setSubmitted(true);
    toast.success('Quote request submitted! Our team will contact you within 24 hours.');
  };

  if (submitted) {
    return (
      <section id="estimator" className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-zinc-950" />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-8 h-8 text-emerald-400" />
          </motion.div>
          <h3 className="text-2xl font-bold text-white mb-2">Quote Submitted!</h3>
          <p className="text-zinc-400 mb-8">We'll review your requirements and send a personalized proposal within 24 hours.</p>
          <Button
            className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full"
            onClick={() => { setSubmitted(false); setStep(0); setSelected([]); setName(''); setEmail(''); }}
          >
            Start New Quote
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="estimator" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/50 text-xs text-zinc-400 mb-4">
            <Zap className="w-3 h-3 text-cyan-400" /> Instant Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Service Quote{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Estimator</span>
          </h2>
          <p className="mt-4 text-zinc-400">Select your services, scale, and SLA to get an instant estimate.</p>
        </motion.div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {['Services', 'Scale', 'SLA', 'Details'].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                step >= i ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-zinc-900/50 text-zinc-500 border border-zinc-800/50'
              }`}>
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                  step >= i ? 'bg-cyan-500 text-zinc-950' : 'bg-zinc-800 text-zinc-500'
                }`}>{i + 1}</span>
                {label}
              </div>
              {i < 3 && <span className="text-zinc-800 text-xs">→</span>}
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-6 md:p-8"
        >
          {/* Step 0: Select Services */}
          {step === 0 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Select services you need</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {services.map((s) => {
                  const isSelected = selected.find((p) => p.id === s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => toggleService({ id: s.id, title: s.title, basePrice: s.basePrice })}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-cyan-500/30 bg-cyan-500/10'
                          : 'border-zinc-800/50 bg-zinc-900/50 hover:border-zinc-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-cyan-500 border-cyan-500' : 'border-zinc-700'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-zinc-950" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{s.title}</p>
                        <p className="text-xs text-zinc-500">From KSh {s.basePrice.toLocaleString()}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex justify-end">
                <Button
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full"
                  onClick={() => setStep(1)}
                >
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 1: Scale */}
          {step === 1 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">What's your business scale?</h3>
              <p className="text-sm text-zinc-500 mb-6">Adjust pricing based on the number of workstations or users.</p>
              <div className="space-y-3">
                {unitScale.map((u, i) => (
                  <button
                    key={u.label}
                    onClick={() => setScaleIndex(i)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                      scaleIndex === i
                        ? 'border-cyan-500/30 bg-cyan-500/10'
                        : 'border-zinc-800/50 bg-zinc-900/50 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Users className={`w-5 h-5 ${scaleIndex === i ? 'text-cyan-400' : 'text-zinc-500'}`} />
                      <span className="text-white font-medium">{u.label}</span>
                    </div>
                    <span className="text-sm text-zinc-500">×{u.multiplier}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button variant="ghost" className="text-zinc-400" onClick={() => setStep(0)}>Back</Button>
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full" onClick={() => setStep(2)}>
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: SLA */}
          {step === 2 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Choose your support level</h3>
              <p className="text-sm text-zinc-500 mb-6">Faster response times for critical business operations.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {(Object.entries(slaPricing) as [keyof typeof slaPricing, typeof slaPricing[keyof typeof slaPricing]][]).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setSla(key)}
                    className={`p-5 rounded-xl border text-left transition-all ${
                      sla === key
                        ? 'border-cyan-500/30 bg-cyan-500/10'
                        : 'border-zinc-800/50 bg-zinc-900/50 hover:border-zinc-700'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                      sla === key ? 'bg-cyan-500/20 text-cyan-400' : 'bg-zinc-800/50 text-zinc-500'
                    }`}>
                      {key === 'critical' ? <Shield className="w-5 h-5" /> : key === 'express' ? <Zap className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    <p className="text-white font-semibold">{val.label}</p>
                    <p className="text-xs text-zinc-500 mt-1">Response: {val.responseTime}</p>
                    <p className="text-xs text-zinc-500">×{val.multiplier}</p>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button variant="ghost" className="text-zinc-400" onClick={() => setStep(1)}>Back</Button>
                <Button className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full" onClick={() => setStep(3)}>
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Details + Summary */}
          {step === 3 && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Your details</h3>
              <p className="text-sm text-zinc-500 mb-6">Enter your contact information to receive the quote.</p>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="pl-10 bg-zinc-900/80 border-zinc-800 text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className="pl-10 bg-zinc-900/80 border-zinc-800 text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Quote Summary */}
              <div className="bg-zinc-950/80 border border-zinc-800/50 rounded-xl p-5 mb-6">
                <h4 className="text-sm font-semibold text-white mb-3">Quote Summary</h4>
                <div className="space-y-2 mb-4">
                  {selected.map((s) => (
                    <div key={s.id} className="flex justify-between text-sm">
                      <span className="text-zinc-400">{s.title}</span>
                      <span className="text-zinc-300">KSh {s.basePrice.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-zinc-800/50 pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-zinc-500">
                    <span>Scale: {unitScale[scaleIndex].label}</span>
                    <span>×{unitScale[scaleIndex].multiplier}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>SLA: {slaPricing[sla].label}</span>
                    <span>×{slaPricing[sla].multiplier}</span>
                  </div>
                </div>
                <div className="border-t border-zinc-800/50 pt-3 mt-3 flex justify-between items-center">
                  <span className="text-white font-semibold">Estimated Monthly</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    KSh {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="ghost" className="text-zinc-400" onClick={() => setStep(2)}>Back</Button>
                <Button
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full"
                  onClick={handleSubmit}
                >
                  Submit Quote Request
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}