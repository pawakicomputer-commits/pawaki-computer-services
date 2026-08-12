export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  inclusions: string[];
  basePrice: number;
  icon: string;
  features: string[];
}

export type ServiceCategory = 'all' | 'software' | 'networking' | 'hardware' | 'support';

export interface QuoteItem {
  serviceId: string;
  serviceTitle: string;
  quantity: number;
  sla: 'standard' | 'express' | 'critical';
  monthlyPrice: number;
}

export interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'received' | 'diagnosing' | 'in_progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  author: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export interface DiagnosticStatus {
  uptime: number;
  latency: number;
  activeShield: boolean;
  activeConnections: number;
  lastScan: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}