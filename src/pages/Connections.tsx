import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { removeConnection, addConnection } from '../store/slices/connectionSlice';
import type { Connection } from '../store/slices/connectionSlice';
import { addActivity } from '../store/slices/activitySlice';
import { 
  Users, 
  Trash2, 
  MessageSquare, 
  UserPlus,
  Plus,
  ShieldCheck,
  Link,
  MoreVertical,
  Activity
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { Modal } from '../components/UI/Modal';
import { Toast } from '../components/UI/Toast';
import { cn } from '../lib/utils';
import { Skeleton } from '../components/UI/Skeleton';

const Connections: React.FC = () => {
  const { connections } = useSelector((state: RootState) => state.connection);
  const dispatch = useDispatch();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'info' });
  const [newConnName, setNewConnName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string, name: string) => {
    dispatch(removeConnection(id));
    dispatch(addActivity({ 
      icon: '🔗', 
      text: `Connection with ${name} terminated`, 
      time: 'Just now', 
      category: 'connection' 
    }));
    setToast({ show: true, message: 'Connection removed', type: 'success' });
  };

  const handleAdd = async () => {
    if (!newConnName) return;
    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const icons = ['🏢', '🎓', '🏥', '🏦', '🛍️', '🎨'];
    const newConn: Connection = {
      id: Math.random().toString(36).substring(7),
      name: newConnName,
      status: 'active',
      icon: icons[Math.floor(Math.random() * icons.length)],
    };
    dispatch(addConnection(newConn));
    dispatch(addActivity({ 
      icon: '🤝', 
      text: `Peer connection established with ${newConnName}`, 
      time: 'Just now', 
      category: 'connection' 
    }));
    setIsModalOpen(false);
    setIsSending(false);
    setNewConnName('');
    showToast('New peer connection established');
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-slide-up">
        <div>
          <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
            Connections
          </h1>
          <p className="text-appleGrey-500 dark:text-appleGrey-400 mt-2 max-w-lg font-medium">
            Secure DIDComm channels established with external organizations and individuals.
          </p>
        </div>
        
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          <span>New Handshake</span>
        </Button>
      </section>

      <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoading ? (
              [1,2,3].map(i => (
                <div key={i} className="apple-card p-6 space-y-4">
                  <div className="flex gap-4">
                    <Skeleton className="w-12 h-12 rounded-2xl shrink-0" />
                    <div className="flex-1 space-y-2">
                       <Skeleton className="h-5 w-2/3" />
                       <Skeleton className="h-4 w-1/3" />
                    </div>
                  </div>
                  <Skeleton className="h-10 w-full rounded-2xl" />
                </div>
              ))
            ) : (
              connections.map((conn) => (
                <div key={conn.id} className="apple-card p-6 flex flex-col gap-6 group hover:-translate-y-1 duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-appleGrey-100 dark:bg-white/5 flex items-center justify-center text-2xl shadow-sm border border-appleGrey-200 dark:border-white/10">
                        {conn.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-appleGrey-700 dark:text-white text-lg tracking-tight leading-none mb-1">{conn.name}</span>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest">
                           <Activity size={10} className="text-green-500" />
                           PID-#{conn.id.substring(0, 6)}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-appleGrey-400">
                      <MoreVertical size={18} />
                    </Button>
                  </div>

                  <div className="bg-green-500/5 dark:bg-green-500/10 border border-green-500/10 rounded-2xl p-4 flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-green-500" />
                        <span className="text-xs font-bold text-green-600 dark:text-green-400">E2EE Channel Active</span>
                     </div>
                     <Badge variant="success" dot>Secure</Badge>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" className="flex-1 gap-2">
                      <MessageSquare size={14} />
                      Messaging
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="px-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                      onClick={() => handleDelete(conn.id, conn.name)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))
            )}
        </div>

        {!isLoading && connections.length === 0 && (
          <div className="apple-card py-24 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-3xl bg-appleGrey-100 dark:bg-white/5 flex items-center justify-center text-3xl">🤝</div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-appleGrey-700 dark:text-white">Expand Your Network</h3>
              <p className="text-appleGrey-500 max-w-sm mx-auto font-medium">
                Establish secure peer-to-peer channels to issue or verify credentials using DIDComm protocols.
              </p>
            </div>
            <Button 
              onClick={() => setIsModalOpen(true)}
              size="lg"
              className="mt-4 shadow-lg shadow-appleBlue-light/20"
            >
              Initialize Handshake
            </Button>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Peer Handshake">
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-appleGrey-500 uppercase tracking-widest px-1">Peer Identity Alias</label>
            <input 
              type="text" 
              placeholder="e.g. University Registry" 
              className="w-full bg-appleGrey-100 dark:bg-white/5 border border-appleGrey-200 dark:border-white/10 rounded-2xl px-5 py-4 text-appleGrey-700 dark:text-white outline-none focus:ring-4 ring-appleBlue-light/10 transition-all font-medium placeholder:text-appleGrey-400"
              value={newConnName}
              onChange={(e) => setNewConnName(e.target.value)}
              disabled={isSending}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button variant="ghost" className="flex-1" onClick={() => setIsModalOpen(false)} disabled={isSending}>Abort</Button>
            <Button 
              className="flex-1 shadow-lg shadow-appleBlue-light/20" 
              onClick={handleAdd}
              disabled={isSending || !newConnName}
              loading={isSending}
            >
              Initialize Link
            </Button>
          </div>
        </div>
      </Modal>

      <Toast 
         message={toast.message} 
         type={toast.type} 
         isVisible={toast.show} 
         onClose={() => setToast({ ...toast, show: false })} 
      />
    </div>
  );
};

export default Connections;
