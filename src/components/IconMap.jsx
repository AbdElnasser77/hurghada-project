import {
  Anchor,
  Building2,
  Bus,
  CarFront,
  Compass,
  Landmark,
  Sparkles,
  Users,
} from 'lucide-react';

const ICONS = {
  Anchor,
  Building2,
  Bus,
  CarFront,
  Compass,
  Landmark,
  Sparkles,
  Users,
};

export function CategoryIcon({ name, className = 'h-5 w-5', strokeWidth = 1.9 }) {
  const Icon = ICONS[name] || Compass;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
