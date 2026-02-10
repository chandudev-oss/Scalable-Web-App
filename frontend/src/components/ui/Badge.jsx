import { clsx } from 'clsx';

const VARIANTS = {
  default: 'bg-white/10 text-text-muted',
  pending: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  completed: 'bg-success/20 text-success border border-success/30',
  primary: 'bg-primary/20 text-primary border border-primary/30',
  accent: 'bg-accent/20 text-accent border border-accent/30',
};

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span className={clsx('inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-medium', VARIANTS[variant], className)}>
      {children}
    </span>
  );
}
