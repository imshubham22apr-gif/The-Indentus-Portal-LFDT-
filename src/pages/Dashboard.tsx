import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { clearActivity, addActivity } from '../store/slices/activitySlice';
import { addToast } from '../store/slices/appSlice';
import { 
  Fingerprint, 
  Users, 
  History, 
  Plus, 
  ArrowRight, 
  Award, 
  Activity,
  ShieldCheck,
  Zap,
  RefreshCcw,
  Terminal,
  Grid
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Skeleton } from '../components/UI/Skeleton';

const Dashboard: React.FC = () => {
  const { currentRole, agentMode } = useSelector((state: RootState) => state.app);
  const { items: activities } = useSelector((state: RootState) => state.activity);
  const { dids } = useSelector((state: RootState) => state.did);
  const { credentials } = useSelector((state: RootState) => state.credential);
  const { connections } = useSelector((state: RootState) => state.connection);
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset system state?")) {
      dispatch(clearActivity());
      dispatch(addActivity({
        icon: '↺',
        text: 'System reset by user',
        time: 'Just now',
        timestamp: Date.now(),
        category: 'system',
        status: 'success'
      }));
      dispatch(addToast({
        title: 'System Reset',
        message: 'System state reset successfully',
        type: 'info'
      }));
    }
  };

  const getSystemStatus = () => {
    const recent = activities.slice(0, 5);
    const failureCount = recent.filter(a => a.status === 'error').length;
    
    if (failureCount >= 3) return { label: 'Attention Required', color: 'text-red-500', bg: 'bg-red-500/10', score: '32' };
    if (failureCount > 0) return { label: 'Issues Detected', color: 'text-amber-500', bg: 'bg-amber-500/10', score: '78' };
    return { label: 'System Normal', color: 'text-green-500', bg: 'bg-green-500/10', score: '100' };
  };

  const status = getSystemStatus();

  const stats = [
    { label: 'Identities', value: dids.length, icon: Fingerprint, color: 'text-blue-500' },
    { label: 'Credentials', value: credentials.length, icon: Award, color: 'text-purple-500' },
    { label: 'Connections', value: connections.length, icon: Users, color: 'text-green-500' },
    { label: 'Active Sessions', value: 3, icon: Zap, color: 'text-amber-500' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-slide-up">
        <div>
          <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
            System Overview
          </h1>
          <p className="text-appleGrey-500 dark:text-appleGrey-400 mt-2 max-w-lg font-medium">
            Manage your decentralized identities and credentials across the {agentMode} network.
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleReset}
            className="apple-button-secondary flex items-center gap-2"
          >
            <RefreshCcw size={16} />
            <span>Reset State</span>
          </button>
          <button className="apple-button-primary flex items-center gap-2">
            <Plus size={16} />
            <span>New DID</span>
          </button>
        </div>
      </section>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div 
            key={stat.label} 
            className="apple-card flex items-center justify-between animate-slide-up"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="space-y-1">
              <span className="text-sm font-semibold text-appleGrey-500 dark:text-appleGrey-400">
                {stat.label}
              </span>
              <div className="text-3xl font-bold text-appleGrey-700 dark:text-white">
                {isLoading ? <Skeleton className="h-9 w-12" /> : stat.value}
              </div>
            </div>
            <div className={cn("p-3 rounded-2xl", stat.color.replace('text', 'bg').concat('/10'), stat.color)}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          {/* Recent Activity Card */}
          <section className="apple-card overflow-hidden !p-0 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Activity size={20} className="text-appleBlue-light" />
                Recent Activity
              </h3>
              <button className="text-appleBlue-light hover:underline text-sm font-medium">View All</button>
            </div>
            <div className="divide-y border-apple-border">
              {isLoading ? (
                [1,2,3,4].map(i => (
                  <div key={i} className="p-4 flex items-center gap-4">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="space-y-1 flex-1">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                  </div>
                ))
              ) : (
                activities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="p-4 flex items-center gap-4 group hover:bg-appleGrey-100/50 dark:hover:bg-white/5 transition-colors">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-lg",
                      activity.status === 'error' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
                    )}>
                      {activity.icon === '👤' ? <Fingerprint size={20} /> : 
                       activity.icon === '🔗' ? <Users size={20} /> : 
                       activity.icon === '📄' ? <Award size={20} /> :
                       activity.icon === '⚡' ? <Zap size={20} /> : 
                       <Activity size={20} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-appleGrey-700 dark:text-appleGrey-100">
                        {activity.text}
                      </p>
                      <span className="text-xs text-appleGrey-500 font-medium">{activity.time}</span>
                    </div>
                    <div className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      activity.category === 'verification' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                      activity.category === 'credential' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' :
                      'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    )}>
                      {activity.category}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Integration Status */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="apple-card animate-slide-up" style={{ animationDelay: '500ms' }}>
              <div className="flex items-center gap-3 mb-4">
                <Terminal size={20} className="text-appleGrey-400" />
                <h4 className="font-bold">Protocol Nodes</h4>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'IDENTUS_CORE_01', status: 'Online', load: '12%' },
                  { name: 'PRISM_RELAY_WEST', status: 'Online', load: '45%' },
                  { name: 'BACKEND_SYNC', status: 'Standby', load: '0%' },
                ].map(node => (
                  <div key={node.name} className="flex items-center justify-between text-sm">
                    <span className="text-appleGrey-500 font-medium">{node.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-appleGrey-400">{node.load}</span>
                      <div className={cn("w-2 h-2 rounded-full", node.status === 'Online' ? 'bg-green-500' : 'bg-appleGrey-300')}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="apple-card animate-slide-up" style={{ animationDelay: '600ms' }}>
              <div className="flex items-center gap-3 mb-4">
                <Grid size={20} className="text-appleGrey-400" />
                <h4 className="font-bold">Security Posture</h4>
              </div>
              <div className="flex flex-col items-center justify-center h-full py-2">
                 <div className="relative w-24 h-24 mb-2 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="48" cy="48" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-appleGrey-200 dark:text-white/5" />
                      <circle cx="48" cy="48" r="40" fill="transparent" stroke="currentColor" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.85)} className="text-appleBlue-light dark:text-appleBlue-dark transition-all duration-1000 ease-out" />
                    </svg>
                    <span className="absolute text-xl font-bold">85%</span>
                 </div>
                 <span className="text-[10px] text-appleGrey-500 font-bold uppercase tracking-widest mt-2">Highly Secure</span>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-6">
          <section className="apple-card bg-appleBlue-light/5 dark:bg-appleBlue-dark/5 border-appleBlue-light/20 animate-slide-up" style={{ animationDelay: '700ms' }}>
            <h3 className="text-lg font-bold mb-1">Health Score</h3>
            <p className="text-appleGrey-500 text-sm mb-6">Real-time system diagnostics.</p>
            
            <div className="flex items-center justify-center p-6 bg-white dark:bg-appleGrey-700/50 rounded-2xl shadow-sm mb-6">
              <div className="text-center">
                <div className={cn("text-5xl font-bold tracking-tighter", status.color)}>
                  {isLoading ? '--' : status.score}
                </div>
                <div className={cn("text-[10px] font-black uppercase tracking-widest mt-1", status.color)}>
                  {status.label}
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-[10px] font-bold text-appleGrey-400 uppercase mb-1">
                    <span>Performance</span>
                    <span>92%</span>
                 </div>
                 <div className="h-1 bg-appleGrey-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-appleBlue-light w-[92%]"></div>
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-[10px] font-bold text-appleGrey-400 uppercase mb-1">
                    <span>Reliability</span>
                    <span>100%</span>
                 </div>
                 <div className="h-1 bg-appleGrey-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-full"></div>
                 </div>
               </div>
            </div>
          </section>

          <section className="apple-card animate-slide-up" style={{ animationDelay: '800ms' }}>
             <h3 className="font-bold mb-4">Quick Links</h3>
             <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Issue VC', path: '/issue', icon: Plus },
                  { label: 'Verify', path: '/verify', icon: ShieldCheck },
                  { label: 'Connections', path: '/connections', icon: Users },
                  { label: 'Cloud Sync', path: '#', icon: Activity },
                ].map(link => (
                  <button key={link.label} className="p-3 rounded-xl border border-appleGrey-200 dark:border-white/5 flex flex-col items-center gap-2 hover:bg-appleGrey-100/50 dark:hover:bg-white/5 transition-all active:scale-95 group">
                    <link.icon size={18} className="text-appleGrey-400 group-hover:text-appleBlue-light transition-colors" />
                    <span className="text-[10px] font-bold text-appleGrey-600 dark:text-appleGrey-400">{link.label}</span>
                  </button>
                ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
