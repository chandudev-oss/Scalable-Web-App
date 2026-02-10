import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { User, Mail, Calendar } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const initials = user?.name?.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase() || '?';
  const joined = user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '—';

  const handleSave = async () => {
    setError('');
    if (!name.trim()) {
      setError('Name required');
      return;
    }
    
    setLoading(true);
    try {
      await updateProfile({ name: name.trim() });
      setEditing(false);
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setEditing(false);
    setError('');
  };

  return (
    <div className="animate-fade-in max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-text-primary">Profile</h1>
        {!editing && <Button variant="secondary" onClick={() => setEditing(true)}>Edit</Button>}
      </div>

      <div className="glass-card p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center text-3xl font-bold text-white shadow-glow">{initials}</div>
          <div className="flex-1 text-center sm:text-left">
            {editing ? (
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full" />
            ) : (
              <h2 className="text-xl font-semibold text-text-primary">{user?.name || '—'}</h2>
            )}
            <p className="text-text-muted mt-1">{user?.email || '—'}</p>
          </div>
        </div>

        {error && <p className="mt-4 text-error text-sm">{error}</p>}

        <dl className="mt-8 space-y-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center"><User className="w-5 h-5 text-primary" /></div>
            <div>
              <dt className="text-sm text-text-muted">Name</dt>
              <dd className="text-text-primary font-medium">{editing ? name : user?.name || '—'}</dd>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center"><Mail className="w-5 h-5 text-accent" /></div>
            <div>
              <dt className="text-sm text-text-muted">Email</dt>
              <dd className="text-text-primary font-medium">{user?.email || '—'}</dd>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center"><Calendar className="w-5 h-5 text-success" /></div>
            <div>
              <dt className="text-sm text-text-muted">Joined</dt>
              <dd className="text-text-primary font-medium">{joined}</dd>
            </div>
          </div>
        </dl>

        {editing && (
          <div className="mt-8 pt-6 border-t border-white/10 flex gap-3">
            <Button variant="primary" onClick={handleSave} loading={loading} disabled={loading}>
              Save
            </Button>
            <Button variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
