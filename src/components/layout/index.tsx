import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Fingerprint, 
  Wallet, 
  PlusSquare, 
  ShieldCheck, 
  Users, 
  QrCode,
  Settings,
  Circle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Sidebar = () => {
  const { dids, credentials, connections } = useSelector((state: RootState) => state.app);

  const navSections = [
    {
      label: 'IDENTITY',
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/', count: null },
        { icon: Fingerprint, label: 'My DIDs', path: '/dids', count: dids.length },
      ]
    },
    {
      label: 'CREDENTIALS',
      items: [
        { icon: Wallet, label: 'Wallet', path: '/wallet', count: credentials.length },
        { icon: PlusSquare, label: 'Issue VC', path: '/issue', count: null },
        { icon: ShieldCheck, label: 'Verify', path: '/verify', count: null },
      ]
    },
    {
      label: 'NETWORK',
      items: [
        { icon: Users, label: 'Connections', path: '/connections', count: connections.length },
        { icon: QrCode, label: 'OOB / QR', path: '/oob', count: null },
      ]
    }
  ];

  return (
    <aside className="w-72 bg-surface h-screen border-r border-border fixed left-0 top-0 flex flex-col z-40 overflow-y-auto">
      <div className="p-8 pb-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-serif text-accent-red font-bold tracking-tight">Identus Portal</h1>
          <p className="text-[10px] font-mono text-text-muted uppercase tracking-[0.2em]">Edge Agent · Offline-First</p>
        </div>
        
        <div className="mt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-success-bg border border-success-border rounded-full">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-success uppercase tracking-wider">offline-first mode</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 pb-8 space-y-8">
        {navSections.map((section) => (
          <div key={section.label}>
            <h3 className="px-4 mb-4 text-[10px] font-mono font-bold text-text-dim uppercase tracking-[0.3em]">
              {section.label}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) => cn(
                    'group flex items-center justify-between px-4 py-3 rounded-sm text-sm font-medium transition-all border-l-2 border-transparent',
                    isActive 
                      ? 'bg-accent-red/5 text-text-primary border-l-accent-red' 
                      : 'text-text-muted hover:bg-surface-raised hover:text-text-primary'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn(
                      'w-4 h-4',
                      // 'group-hover:text-accent-red transition-colors'
                    )} />
                    <span className="font-sans">{item.label}</span>
                  </div>
                  {item.count !== null && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-border rounded text-text-muted group-hover:bg-accent-red group-hover:text-white transition-colors">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 text-text-muted hover:text-text-primary transition-colors text-sm w-full font-sans">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

interface TopbarProps {
  title: string;
  actions?: React.ReactNode;
}

const Topbar: React.FC<TopbarProps> = ({ title, actions }) => {
  return (
    <header className="h-20 bg-background/80 backdrop-blur-md border-b border-border fixed top-0 right-0 left-72 z-30 flex items-center justify-between px-10">
      <h2 className="text-2xl font-serif text-text-primary font-bold tracking-tight">{title}</h2>
      <div className="flex items-center gap-4">
        {actions}
        <div className="w-8 h-8 rounded-full bg-border/20 border border-border flex items-center justify-center text-accent-red">
          <Circle className="w-4 h-4 fill-current" />
        </div>
      </div>
    </header>
  );
};

export { Sidebar, Topbar };
