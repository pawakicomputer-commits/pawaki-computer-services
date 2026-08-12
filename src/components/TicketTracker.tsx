import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Search, Clock, CircleCheck, CircleAlert, Loader, ArrowRight, Ticket, User, Bot } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import type { SupportTicket, TicketMessage } from '../types';

const stages = [
  { key: 'received', label: 'Received', icon: Clock },
  { key: 'diagnosing', label: 'Diagnosing', icon: Loader },
  { key: 'in_progress', label: 'In Progress', icon: CircleAlert },
  { key: 'resolved', label: 'Resolved', icon: CircleCheck },
] as const;

const stageColors: Record<string, string> = {
  received: 'bg-zinc-800 text-zinc-400',
  diagnosing: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  resolved: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
};

const agentResponses: Record<string, string[]> = {
  received: [
    "Thanks for reaching out! We've received your ticket and it's in our queue.",
    "Our support team will review your issue shortly. Average response time is 15 minutes.",
  ],
  diagnosing: [
    "Our engineering team is now analyzing the issue you reported.",
    "We've identified the root cause and are working on a fix. ETA: 2 hours.",
  ],
  in_progress: [
    "A support engineer is actively working on your issue. We'll keep you updated.",
    "We're deploying a hotfix to resolve this. You'll be notified once it's live.",
  ],
  resolved: [
    "The issue has been resolved. We've applied the necessary fix and verified everything is working.",
    "Your ticket has been marked as resolved. If the issue persists, please reply to reopen.",
  ],
};

function generateTicketId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TS-${num}`;
}

function simulateProgress(current: SupportTicket['status']): SupportTicket['status'] {
  const keys = stages.map((s) => s.key);
  const idx = keys.indexOf(current);
  if (idx < keys.length - 1) return keys[idx + 1];
  return current;
}

export default function TicketTracker() {
  const [mode, setMode] = useState<'create' | 'track'>('create');
  const [ticketId, setTicketId] = useState('');
  const [searchId, setSearchId] = useState('');
  const [ticket, setTicket] = useState<SupportTicket | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('software');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [ticket?.messages]);

  const createTicket = () => {
    if (!title.trim()) {
      toast.error('Please enter a ticket title.');
      return;
    }
    const newId = generateTicketId();
    const newTicket: SupportTicket = {
      id: newId,
      title,
      description,
      category,
      priority: 'medium',
      status: 'received',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: 'msg-1',
          author: 'user',
          text: description || title,
          timestamp: new Date().toISOString(),
        },
        {
          id: 'msg-2',
          author: 'agent',
          text: agentResponses.received[0],
          timestamp: new Date().toISOString(),
        },
      ],
    };
    const existing = JSON.parse(localStorage.getItem('techserv_tickets') || '{}');
    existing[newId] = newTicket;
    localStorage.setItem('techserv_tickets', JSON.stringify(existing));
    setTicket(newTicket);
    setTicketId(newId);
    setMode('track');
    toast.success(`Ticket #${newId} created!`);
  };

  const trackTicket = () => {
    if (!searchId.trim()) {
      toast.error('Please enter a ticket ID.');
      return;
    }
    const id = searchId.toUpperCase().startsWith('TS-') ? searchId.toUpperCase() : `TS-${searchId}`;
    const existing = JSON.parse(localStorage.getItem('techserv_tickets') || '{}');
    const found = existing[id];
    if (!found) {
      toast.error(`Ticket #${id} not found. Please check the ID and try again.`);
      return;
    }
    setTicket(found);
    setTicketId(id);
  };

  const simulateProgressClick = () => {
    if (!ticket) return;
    const nextStatus = simulateProgress(ticket.status) as SupportTicket['status'];
    const agentMsgs = agentResponses[nextStatus] || ['Status updated.'];
    const newMessages: TicketMessage[] = agentMsgs.map((text, i) => ({
      id: `msg-${Date.now()}-${i}`,
      author: 'agent' as const,
      text,
      timestamp: new Date().toISOString(),
    }));
    const updated: SupportTicket = {
      ...ticket,
      status: nextStatus as SupportTicket['status'],
      updatedAt: new Date().toISOString(),
      messages: [...ticket.messages, ...newMessages],
    };
    const existing = JSON.parse(localStorage.getItem('techserv_tickets') || '{}');
    existing[ticket.id] = updated;
    localStorage.setItem('techserv_tickets', JSON.stringify(existing));
    setTicket(updated);
    if (nextStatus === 'resolved') {
      toast.success('Ticket resolved!');
    }
  };

  const sendMessage = () => {
    if (!messageInput.trim() || !ticket) return;
    const userMsg: TicketMessage = {
      id: `msg-${Date.now()}`,
      author: 'user',
      text: messageInput,
      timestamp: new Date().toISOString(),
    };
    const agentReply: TicketMessage = {
      id: `msg-${Date.now()}-reply`,
      author: 'agent',
      text: "Thank you for your message. Our team has been notified and will respond shortly. Current status: " + ticket.status.replace('_', ' '),
      timestamp: new Date().toISOString(),
    };
    const updated: SupportTicket = {
      ...ticket,
      messages: [...ticket.messages, userMsg, agentReply],
      updatedAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem('techserv_tickets') || '{}');
    existing[ticket.id] = updated;
    localStorage.setItem('techserv_tickets', JSON.stringify(existing));
    setTicket(updated);
    setMessageInput('');
  };

  return (
    <section id="tickets" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-zinc-950">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/50 text-xs text-zinc-400 mb-4">
            <Ticket className="w-3 h-3 text-cyan-400" /> Support Portal
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white">
            Ticket{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Tracker
            </span>
          </h2>
          <p className="mt-4 text-zinc-400">Submit a new issue or track an existing ticket in real-time.</p>
        </motion.div>

        {/* Mode Toggle */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <button
            onClick={() => { setMode('create'); setTicket(null); }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              mode === 'create'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800/50 hover:border-zinc-700'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 inline mr-1.5" /> New Ticket
          </button>
          <button
            onClick={() => setMode('track')}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              mode === 'track'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                : 'bg-zinc-900/50 text-zinc-400 border border-zinc-800/50 hover:border-zinc-700'
            }`}
          >
            <Search className="w-3.5 h-3.5 inline mr-1.5" /> Track Ticket
          </button>
        </div>

        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/50 rounded-2xl overflow-hidden"
        >
          {mode === 'create' && !ticket && (
            <div className="p-6 md:p-8">
              <h3 className="text-lg font-semibold text-white mb-4">Submit a Support Ticket</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Issue Category</label>
                  <div className="flex flex-wrap gap-2">
                    {['software', 'networking', 'hardware', 'other'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          category === cat
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800/50 hover:border-zinc-700'
                        }`}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Title</label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief description of the issue"
                    className="bg-zinc-900/80 border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Description (optional)</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide more details about the issue..."
                    rows={3}
                    className="w-full rounded-xl bg-zinc-900/80 border border-zinc-800 text-white px-4 py-3 text-sm placeholder:text-zinc-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 resize-none"
                  />
                </div>
                <Button
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full"
                  onClick={createTicket}
                >
                  <Ticket className="w-4 h-4 mr-2" /> Submit Ticket
                </Button>
              </div>
            </div>
          )}

          {mode === 'track' && !ticket && (
            <div className="p-6 md:p-8">
              <h3 className="text-lg font-semibold text-white mb-2">Track Your Ticket</h3>
              <p className="text-sm text-zinc-500 mb-6">Enter your ticket ID (e.g. TS-8042) to check the status.</p>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    placeholder="TS-0000"
                    className="pl-10 bg-zinc-900/80 border-zinc-800 text-white font-mono"
                    onKeyDown={(e) => e.key === 'Enter' && trackTicket()}
                  />
                </div>
                <Button
                  className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full shrink-0"
                  onClick={trackTicket}
                >
                  <Search className="w-4 h-4 mr-1.5" /> Track
                </Button>
              </div>
            </div>
          )}

          {/* Ticket View */}
          {ticket && (
            <div>
              {/* Ticket Header */}
              <div className="p-6 border-b border-zinc-800/50">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-white font-semibold">#{ticket.id}</h3>
                      <Badge className={`text-xs px-2 py-0.5 rounded-full border ${stageColors[ticket.status]}`}>
                        {ticket.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-zinc-300 text-sm">{ticket.title}</p>
                    <p className="text-zinc-600 text-xs mt-1">
                      Created {new Date(ticket.createdAt).toLocaleDateString()} · {ticket.category}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-zinc-700 text-zinc-400 rounded-full shrink-0"
                    onClick={() => { setTicket(null); setTicketId(''); setSearchId(''); }}
                  >
                    Close
                  </Button>
                </div>
              </div>

              {/* Progress tracker */}
              <div className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/50">
                <div className="flex items-center justify-between">
                  {stages.map((stage, i) => {
                    const StageIcon = stage.icon;
                    const currentIdx = stages.findIndex((s) => s.key === ticket.status);
                    const isActive = i <= currentIdx;
                    const isCurrent = i === currentIdx;
                    return (
                      <div key={stage.key} className="flex items-center gap-2">
                        <div className={`flex items-center gap-2 ${i < stages.length - 1 ? 'flex-1' : ''}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-zinc-800/50 text-zinc-600'
                          } ${isCurrent ? 'ring-2 ring-cyan-500/30' : ''}`}>
                            <StageIcon className="w-4 h-4" />
                          </div>
                          <span className={`text-xs hidden sm:inline ${isActive ? 'text-cyan-300' : 'text-zinc-600'}`}>
                            {stage.label}
                          </span>
                        </div>
                        {i < stages.length - 1 && (
                          <div className={`h-px w-8 sm:w-12 ${i < currentIdx ? 'bg-cyan-500/50' : 'bg-zinc-800'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
                {ticket.status !== 'resolved' && (
                  <div className="mt-4 flex justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-zinc-700 text-zinc-400 rounded-full text-xs"
                      onClick={simulateProgressClick}
                    >
                      <ArrowRight className="w-3 h-3 mr-1" /> Simulate Next Stage
                    </Button>
                  </div>
                )}
              </div>

              {/* Chat messages */}
              <div className="p-6 max-h-80 overflow-y-auto space-y-4">
                {ticket.messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-3 ${msg.author === 'user' ? 'justify-end' : ''}`}>
                    {msg.author === 'agent' && (
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4 text-cyan-400" />
                      </div>
                    )}
                    <div className={`max-w-[75%] ${msg.author === 'user' ? 'order-1' : ''}`}>
                      <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                        msg.author === 'user'
                          ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/20'
                          : 'bg-zinc-800/50 text-zinc-300 border border-zinc-800/50'
                      }`}>
                        {msg.text}
                      </div>
                      <p className="text-[10px] text-zinc-600 mt-1 px-1">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    {msg.author === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-zinc-400" />
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message input */}
              <div className="p-4 border-t border-zinc-800/50">
                <div className="flex gap-3">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Type a message to the support team..."
                    className="bg-zinc-900/80 border-zinc-800 text-white"
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button
                    className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 rounded-full shrink-0"
                    onClick={sendMessage}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}