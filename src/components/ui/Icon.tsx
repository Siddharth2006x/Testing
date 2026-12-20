"use client";

import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Binary,
  Blocks,
  Bot,
  Boxes,
  Braces,
  Brain,
  CalendarDays,
  ChartLine,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleDot,
  Code2,
  Compass,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  Filter,
  Gauge,
  GitBranch,
  GraduationCap,
  Heart,
  Hexagon,
  Info,
  Layers,
  LayoutDashboard,
  Lightbulb,
  LoaderCircle,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  PanelTop,
  Quote,
  Radar,
  Recycle,
  Rocket,
  Satellite,
  ScanSearch,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Target,
  Terminal,
  Trash2,
  Trophy,
  Waves,
  Workflow,
  Wrench,
  X,
  Zap,
} from "lucide-react";

type IconProps = React.ComponentProps<typeof Brain>;

const registry = {
  activity: Activity,
  arrowDown: ArrowDown,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  award: Award,
  badge: BadgeCheck,
  binary: Binary,
  blocks: Blocks,
  bot: Bot,
  boxes: Boxes,
  braces: Braces,
  brain: Brain,
  calendar: CalendarDays,
  chart: ChartLine,
  check: Check,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  circleDot: CircleDot,
  code: Code2,
  compass: Compass,
  copy: Copy,
  cpu: Cpu,
  database: Database,
  download: Download,
  error: CircleAlert,
  external: ExternalLink,
  eye: Eye,
  filter: Filter,
  gauge: Gauge,
  git: GitBranch,
  graduation: GraduationCap,
  heart: Heart,
  hexagon: Hexagon,
  info: Info,
  layers: Layers,
  layout: LayoutDashboard,
  lightbulb: Lightbulb,
  loader: LoaderCircle,
  mail: Mail,
  mapPin: MapPin,
  menu: Menu,
  message: MessageSquare,
  network: Network,
  panel: PanelTop,
  quote: Quote,
  radar: Radar,
  recycle: Recycle,
  rocket: Rocket,
  satellite: Satellite,
  scan: ScanSearch,
  send: Send,
  shield: ShieldCheck,
  sparkles: Sparkles,
  sprout: Sprout,
  star: Star,
  success: CircleCheck,
  target: Target,
  terminal: Terminal,
  trash: Trash2,
  trophy: Trophy,
  waves: Waves,
  workflow: Workflow,
  wrench: Wrench,
  x: X,
  zap: Zap,
} as const;

export type IconName = keyof typeof registry;

type Props = IconProps & {
  name: IconName | (string & {});
  /** Decorative by default. Pass a label to expose it to assistive tech. */
  label?: string;
};

export function Icon({ name, label, className, ...rest }: Props) {
  const Component = registry[name as IconName] ?? Sparkles;

  return (
    <Component
      className={className}
      strokeWidth={1.6}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable={false}
      {...rest}
    />
  );
}
