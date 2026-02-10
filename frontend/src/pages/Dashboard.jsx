import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ListTodo, User, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const joined = user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : null;
  const firstName = user?.name?.split(' ')[0] || 'User';

  return (
    <div className="animate-fade-in">
      <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Welcome back, {firstName}</h1>
      <p className="text-text-muted mb-8">Here's your workspace overview.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
        <Link to="/tasks" className="glass-card p-6 flex items-center gap-4 hover:border-primary/30 hover:shadow-glow transition-all group">
          <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30"><ListTodo className="w-6 h-6 text-primary" /></div>
          <div><p className="font-semibold text-text-primary">Tasks</p><p className="text-sm text-text-muted">View and manage</p></div>
        </Link>
        <Link to="/profile" className="glass-card p-6 flex items-center gap-4 hover:border-accent/30 hover:shadow-glow-accent transition-all group">
          <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center group-hover:bg-accent/30"><User className="w-6 h-6 text-accent" /></div>
          <div><p className="font-semibold text-text-primary">Profile</p><p className="text-sm text-text-muted">Your account</p></div>
        </Link>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-success/20 border border-success/30 flex items-center justify-center"><TrendingUp className="w-6 h-6 text-success" /></div>
          <div><p className="font-semibold text-text-primary">Workspace</p><p className="text-sm text-text-muted">Member since {joined || '—'}</p></div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Quick info</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-text-muted">Name</dt>
            <dd className="text-text-primary font-medium">{user?.name || '—'}</dd>
          </div>
          <div>
            <dt className="text-sm text-text-muted">Email</dt>
            <dd className="text-text-primary font-medium">{user?.email || '—'}</dd>
          </div>
          <div>
            <dt className="text-sm text-text-muted">Member since</dt>
            <dd className="text-text-primary font-medium">{joined || '—'}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
