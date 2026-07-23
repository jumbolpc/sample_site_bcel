import {
  Wallet,
  CreditCard,
  PiggyBank,
  Briefcase,
  Landmark,
  Receipt,
  Smartphone,
  QrCode,
  ShieldCheck,
  Send,
  Globe,
  FileText,
  TrendingUp,
  MapPin,
  Search,
  Calendar,
  Download,
} from 'lucide-react';

export const ICON_MAP = {
  wallet: Wallet,
  'credit-card': CreditCard,
  'piggy-bank': PiggyBank,
  briefcase: Briefcase,
  landmark: Landmark,
  receipt: Receipt,
  smartphone: Smartphone,
  'qr-code': QrCode,
  'shield-check': ShieldCheck,
  send: Send,
  globe: Globe,
  'file-text': FileText,
  'trending-up': TrendingUp,
  'map-pin': MapPin,
  search: Search,
  calendar: Calendar,
  download: Download,
};

export function getIcon(slug) {
  return ICON_MAP[slug] || FileText;
}
