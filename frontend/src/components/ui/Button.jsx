import { clsx } from 'clsx';

const VARIANTS = {
  primary: 'bg-gradient-to-r from-primary to-violet-500 text-white hover:shadow-glow active:scale-[0.98]',
  secondary: 'bg-card border border-white/10 text-text-primary hover:bg-white/5 hover:border-primary/30',
  ghost: 'text-text-muted hover:text-text-primary hover:bg-white/5',
  accent: 'bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 hover:shadow-glow-accent',
  danger: 'bg-error/20 text-error border border-error/30 hover:bg-error/30',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
};

const BASE = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed';

export default function Button({ children, variant = 'primary', size = 'md', className, loading, disabled, type = 'button', ...props }) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(BASE, VARIANTS[variant], SIZES[size], className)}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
            <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75" />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
