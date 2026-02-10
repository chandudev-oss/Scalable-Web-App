import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-card border border-white/10 flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-10 h-10 text-text-muted" />
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-2">404</h1>
        <p className="text-text-muted text-lg mb-8">Page not found.</p>
        <Link to="/"><Button variant="primary">Go home</Button></Link>
      </div>
    </div>
  );
}
