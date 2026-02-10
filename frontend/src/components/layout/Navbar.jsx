import { useNavigate, Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Menu as HeadlessMenu, Transition } from '@headlessui/react';
import { clsx } from 'clsx';

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initials = user?.name?.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase() || '?';

  return (
    <header className="sticky top-0 z-30 glass border-b border-white/5 h-14 flex items-center justify-between px-4 lg:px-8">
      <button type="button" onClick={onMenuClick} className="lg:hidden rounded-lg p-2 text-text-muted hover:text-text-primary hover:bg-white/5">
        <Menu className="w-6 h-6" />
      </button>
      <div className="flex-1 lg:flex-none" />
      
      <HeadlessMenu as="div" className="relative">
        <HeadlessMenu.Button className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/5">
          <div className="w-9 h-9 rounded-full bg-primary/30 border border-primary/50 flex items-center justify-center text-sm font-medium text-primary">{initials}</div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-text-primary">{user?.name || 'User'}</p>
            <p className="text-xs text-text-muted truncate max-w-[140px]">{user?.email}</p>
          </div>
        </HeadlessMenu.Button>
        <Transition enter="transition duration-100" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="transition duration-75" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
          <HeadlessMenu.Items className="absolute right-0 mt-2 w-56 origin-top-right glass-card py-1 focus:outline-none animate-slide-up">
            <div className="px-4 py-3 border-b border-white/5 sm:hidden">
              <p className="text-sm font-medium text-text-primary">{user?.name}</p>
              <p className="text-xs text-text-muted truncate">{user?.email}</p>
            </div>
            <HeadlessMenu.Item>
              {({ active }) => <Link to="/profile" className={clsx('block px-4 py-2 text-sm', active ? 'bg-white/5 text-text-primary' : 'text-text-muted')}>Profile</Link>}
            </HeadlessMenu.Item>
            <HeadlessMenu.Item>
              {({ active }) => <button type="button" onClick={() => { logout(); navigate('/login'); }} className={clsx('block w-full text-left px-4 py-2 text-sm text-error', active && 'bg-error/10')}>Logout</button>}
            </HeadlessMenu.Item>
          </HeadlessMenu.Items>
        </Transition>
      </HeadlessMenu>
    </header>
  );
}
