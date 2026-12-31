import {
  Server, Layout, Database, Brain, Cloud, Layers, Sparkles, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  server: Server,
  layout: Layout,
  database: Database,
  brain: Brain,
  cloud: Cloud,
  layers: Layers,
  sparkles: Sparkles,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Sparkles;
  return <C className={className} aria-hidden />;
}
