import React from "react";
import {
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  MessageSquareHeart,
  Footprints,
  Building2,
  Utensils,
  GraduationCap,
  Heart,
  PhoneCall,
  Clock,
  CalendarCheck,
  Landmark,
  Compass,
  Bell,
  HelpCircle,
} from "lucide-react";

export const ICON_MAP = {
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  MessageSquareHeart,
  Footprints,
  Building2,
  Utensils,
  GraduationCap,
  Heart,
  PhoneCall,
  Clock,
  CalendarCheck,
  Landmark,
  Compass,
  Bell,
  HelpCircle,
};

export const SERVICE_ICON_OPTIONS = [
  { key: "BookOpen", label: "Madrasah / Qur'an (Book)" },
  { key: "HeartHandshake", label: "Nikah / Counselling (Handshake)" },
  { key: "ShieldCheck", label: "Janazah / Safeguarding (Shield)" },
  { key: "Sparkles", label: "New Muslims / Events (Sparkles)" },
  { key: "Users", label: "Youth / Community (Users)" },
  { key: "MessageSquareHeart", label: "Imam Advice / Care (Message)" },
  { key: "Utensils", label: "Food Bank / Welfare (Utensils)" },
  { key: "Building2", label: "Hall Booking / Facilities (Building)" },
  { key: "GraduationCap", label: "Education / Seminars (Grad Cap)" },
  { key: "Heart", label: "Charity / Support (Heart)" },
  { key: "Landmark", label: "Mosque / Heritage (Landmark)" },
  { key: "CalendarCheck", label: "Bookings / Schedule (Calendar)" },
];

export const VISITOR_ICON_OPTIONS = [
  { key: "Footprints", label: "Shoes Off (Footprints)" },
  { key: "Users", label: "Dress & Welcome (Users)" },
  { key: "BookOpen", label: "Quiet & Respect (Book)" },
  { key: "ShieldCheck", label: "Safety & Accessibility (Shield)" },
  { key: "Clock", label: "Arrival / Timings (Clock)" },
  { key: "Compass", label: "Directions / Qiblah (Compass)" },
  { key: "HeartHandshake", label: "Hospitality (Handshake)" },
  { key: "HelpCircle", label: "Visitor Helpdesk (Help)" },
];

export function resolveIcon(iconOrKey, FallbackIcon = BookOpen) {
  if (typeof iconOrKey === "function" || (typeof iconOrKey === "object" && iconOrKey !== null)) {
    return iconOrKey;
  }
  if (typeof iconOrKey === "string" && ICON_MAP[iconOrKey]) {
    return ICON_MAP[iconOrKey];
  }
  return FallbackIcon;
}

export function DynamicIcon({ icon, iconKey, fallback = BookOpen, ...props }) {
  const IconComp = resolveIcon(icon || iconKey, fallback);
  return React.createElement(IconComp, props);
}
