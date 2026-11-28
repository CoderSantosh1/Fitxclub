// Maps the icon name strings used in data/fitxclub.json to icon components.
import {
  Apple,
  Clock,
  Dumbbell,
  Flower2,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Trophy,
  Users,
  type LucideProps,
} from "lucide-react";
import { Facebook, Instagram, Whatsapp, Youtube } from "./Social";

const ICONS = {
  Apple,
  Clock,
  Dumbbell,
  Flower2,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Trophy,
  Users,
  Instagram,
  Facebook,
  Youtube,
  Whatsapp,
} as const;

export type IconName = keyof typeof ICONS;

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = ICONS[name as IconName];
  if (!Cmp) {
    if (process.env.NODE_ENV !== "production") console.warn(`[Icon] unknown icon "${name}" in data/fitxclub.json`);
    return null;
  }
  return <Cmp {...(props as { className?: string })} />;
}
