import { Link } from 'react-router-dom';
import { ShieldX } from 'lucide-react';
import Button from '../components/ui/Button';

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-error/10 border border-error/30 flex items-center justify-center mx-auto mb-6">
          <ShieldX className="w-10 h-10 text-error" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Access denied</h1>
        <p className="text-text-muted text-lg mb-8 max-w-md">You don't have permission. Sign in or contact support.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/login"><Button variant="primary">Sign in</Button></Link>
          <Link to="/"><Button variant="secondary">Go home</Button></Link>
        </div>
      </div>
    </div>
  );
}
