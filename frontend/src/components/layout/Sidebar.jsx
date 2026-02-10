import { NavLink, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { LayoutDashboard, ListTodo, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks', icon: ListTodo, label: 'Tasks' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return (
    <aside className={clsx('fixed top-0 left-0 z-40 h-screen w-64 glass border-r border-white/5 flex flex-col transform transition-transform duration-300 lg:translate-x-0', isOpen ? 'translate-x-0' : '-translate-x-full')}>
      <div className="p-6 border-b border-white/5">
        <NavLink to="/dashboard" className="flex items-center gap-3" onClick={() => onClose?.()}>
          <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center"><LayoutDashboard className="w-5 h-5 text-white" /></div>
          <span className="font-semibold text-text-primary text-lg">TaskFlow</span>
        </NavLink>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} onClick={() => onClose?.()} className={({ isActive }) => clsx('flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all', isActive ? 'bg-primary/20 text-primary border border-primary/30' : 'text-text-muted hover:text-text-primary hover:bg-white/5')}>
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button type="button" onClick={() => { logout(); navigate('/login'); onClose?.(); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-text-muted hover:text-error hover:bg-error/10 transition-all">
          <LogOut className="w-5 h-5 shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  );
}
