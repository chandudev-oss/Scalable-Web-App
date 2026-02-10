import { clsx } from 'clsx';

const SIZES = { sm: 'h-6 w-6 border-2', md: 'h-10 w-10 border-2', lg: 'h-12 w-12 border-2' };

export default function Loader({ size = 'md', className }) {
  return (
    <div
      className={clsx('animate-spin rounded-full border-primary border-t-transparent', SIZES[size], className)}
      role="status"
      aria-label="Loading"
    />
  );
}
