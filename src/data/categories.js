import {
  PanelsTopLeft,
  Gauge,
  Lightbulb,
  Bug,
  MessagesSquare,
} from "lucide-react";
export const groups = [
  { name: "All", label: "Total feedback", icon: MessagesSquare },
  { name: "UI", label: "UI feedback", icon: PanelsTopLeft },
  { name: "Performance", icon: Gauge },
  { name: "Feature Request", label: "Feature requests", icon: Lightbulb },
  { name: "Bug", label: "Bug reports", icon: Bug },
];
export const categories = groups.slice(1).map((g) => g.name);
