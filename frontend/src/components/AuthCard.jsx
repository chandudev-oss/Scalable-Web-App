import { clsx } from 'clsx';

export default function AuthCard({ title, subtitle, children, className }) {
  return (
    <div className={clsx('glass-card p-8 w-full max-w-md animate-fade-in border border-white/10 shadow-glow', className)}>
      {title && <h1 className="text-2xl font-bold text-text-primary mb-1">{title}</h1>}
      {subtitle && <p className="text-text-muted text-sm mb-6">{subtitle}</p>}
      {children}
    </div>
  );
}
