import {
  Atom,
  Beaker,
  BookOpen,
  Boxes,
  Braces,
  Calculator,
  Code2,
  Coffee,
  Cpu,
  Database,
  Dna,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  HardDrive,
  Landmark,
  Layers,
  Monitor,
  Network,
  Palette,
  Server,
  Sigma,
  Table2,
  Target,
  Terminal,
  Zap,
} from 'lucide-react';
import type {SubjectIconKey, SubjectIconTone} from '@/types/adminSubjects';

const SUBJECT_ICON_MAP: Record<SubjectIconKey, typeof Layers> = {
  sigma: Sigma,
  code: Code2,
  database: Database,
  monitor: Monitor,
  target: Target,
  'file-code': FileCode2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  layers: Layers,
  server: Server,
  table: Table2,
  'hard-drive': HardDrive,
  cpu: Cpu,
  network: Network,
  boxes: Boxes,
  terminal: Terminal,
  coffee: Coffee,
  'git-branch': GitBranch,
  calculator: Calculator,
  'book-open': BookOpen,
  globe: Globe,
  flask: FlaskConical,
  zap: Zap,
  beaker: Beaker,
  dna: Dna,
  landmark: Landmark,
};

const SUBJECT_TONE_CLASSES: Record<SubjectIconTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand/15',
  success: 'bg-success-bg text-success-text border-success/15',
  secondary:
    'bg-secondary-soft text-brand-secondary-text border-brand-secondary/20',
  warning: 'bg-warning-soft text-warning-text border-warning/20',
  info: 'bg-info-bg text-info-text border-info/20',
};

export function AdminSubjectIconBadge({
  icon,
  tone,
}: {
  icon: SubjectIconKey;
  tone: SubjectIconTone;
}) {
  const Icon = SUBJECT_ICON_MAP[icon] ?? Layers;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-card-compact border ${SUBJECT_TONE_CLASSES[tone]}`}
    >
      <Icon className="h-icon-md w-icon-md" strokeWidth={1.85} />
    </span>
  );
}
