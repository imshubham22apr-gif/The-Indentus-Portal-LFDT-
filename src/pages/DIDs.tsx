import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addDID, updateDID } from '../store/slices/didSlice';
import type { DID } from '../store/slices/didSlice';
import { addActivity } from '../store/slices/activitySlice';
import { 
  Fingerprint, 
  Copy, 
  Trash2, 
  Plus, 
  Globe, 
  History,
  ShieldCheck,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { Toast } from '../components/UI/Toast';
import { Modal } from '../components/UI/Modal';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { cn } from '../lib/utils';
import { Skeleton } from '../components/UI/Skeleton';

const DIDs: React.FC = () => {
  const { dids } = useSelector((state: RootState) => state.did);
  const { agentMode } = useSelector((state: RootState) => state.app);
  const dispatch = useDispatch();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'info' });
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [newDID, setNewDID] = useState({ alias: '', curve: 'Secp256k1' as 'Secp256k1' | 'Ed25519' });

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
  };

  const handleCreateDID = async () => {
    if (!newDID.alias) return showToast('Alias is required', 'error');
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const did: DID = {
      id: Math.random().toString(36).substring(7),
      alias: newDID.alias,
      curve: newDID.curve,
      status: 'local',
      txHash: null,
      created: new Date().toISOString().split('T')[0],
    };
    
    dispatch(addDID(did));
    dispatch(addActivity({ 
      icon: '👤', 
      text: `${newDID.alias} DID created locally`, 
      time: 'Just now', 
      category: 'did',
      status: 'success'
    }));
    
    setIsModalOpen(false);
    setIsProcessing(false);
    setNewDID({ alias: '', curve: 'Secp256k1' });
    showToast('Identity generated successfully');
  };

  const handlePublish = async (did: DID) => {
    if (agentMode === 'cloud') {
        return showToast('Cloud Agent configuration required', 'error');
    }
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const isError = Math.random() > 0.8; 
    if (isError) {
      setIsProcessing(false);
      showToast('Blockchain sync failed', 'error');
      dispatch(addActivity({
        icon: '✖',
        text: `Sync failure for ${did.alias}`,
        time: 'Just now',
        category: 'did',
        status: 'error'
      }));
      return;
    }

    const updated: DID = {
      ...did,
      status: 'published',
      txHash: '9e3f1a2b4c5d6e7f8g9h1i2j3k4l5m6n',
    };
    dispatch(updateDID(updated));
    dispatch(addActivity({ 
      icon: '✔', 
      text: `${did.alias} published on-chain`, 
      time: 'Just now', 
      category: 'did',
      status: 'success'
    }));
    setIsProcessing(false);
    showToast('Identity published to network');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('DID identifier copied', 'info');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-slide-up">
        <div>
          <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
            My Identities
          </h1>
          <p className="text-appleGrey-500 dark:text-appleGrey-400 mt-2 max-w-lg font-medium">
            Manage your decentralized identifiers (DIDs) and their lifecycle on the {agentMode === 'edge' ? 'Cardano Local' : 'Cloud'} network.
          </p>
        </div>
        
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus size={18} />
          <span>New Identity</span>
        </Button>
      </section>

      <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="space-y-4">
            {isLoading ? (
              [1,2].map(i => (
                <div key={i} className="apple-card p-6 flex gap-8 items-center">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-1/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-10 w-24 rounded-full" />
                </div>
              ))
            ) : (
              dids.map((did) => (
                <div key={did.id} className="apple-card p-6 flex flex-col md:flex-row md:items-center gap-6 group hover:translate-x-1 duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-appleBlue-light/10 dark:bg-appleBlue-dark/10 flex items-center justify-center text-appleBlue-light dark:text-appleBlue-dark shrink-0">
                    <Fingerprint size={28} />
                  </div>

                  <div className="flex flex-col gap-1 flex-1">
                    <div className="flex items-center gap-3">
                       <span className="font-bold text-appleGrey-700 dark:text-white text-lg tracking-tight">{did.alias}</span>
                       <Badge variant={did.status === 'published' ? 'success' : 'warning'} dot>
                         {did.status === 'published' ? 'On-Chain' : 'Local'}
                       </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-xs text-appleGrey-500 font-medium truncate max-w-sm">did:prism:{did.id}</span>
                       <button 
                         className="p-1.5 rounded-full hover:bg-appleGrey-100 dark:hover:bg-white/5 text-appleGrey-400 dark:text-appleGrey-500 transition-colors"
                         onClick={() => copyToClipboard(`did:prism:${did.alias}:${did.id}`)}
                       >
                         <Copy size={12} />
                       </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:flex items-center gap-8 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest">Curve</span>
                      <span className="text-sm font-semibold text-appleGrey-600 dark:text-appleGrey-300">{did.curve}</span>
                    </div>
                    {did.txHash && (
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest">Transaction</span>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-appleGrey-600 dark:text-appleGrey-300">
                           <ShieldCheck size={14} className="text-green-500" />
                           <span className="truncate w-24">{did.txHash.substring(0, 12)}...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 ml-auto">
                    {did.status === 'local' && (
                       <Button 
                         variant="primary"
                         size="sm"
                         className="gap-2"
                         onClick={() => handlePublish(did)}
                         disabled={isProcessing || agentMode === 'cloud'}
                       >
                          {isProcessing ? <div className="w-3 h-3 border-2 border-white/20 border-t-white animate-spin" /> : <Globe size={14} />}
                          <span>Sync On-Chain</span>
                       </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                       <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
              ))
            )}
            {!isLoading && dids.length === 0 && (
              <div className="apple-card py-24 flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 rounded-3xl bg-appleGrey-100 dark:bg-white/5 flex items-center justify-center text-3xl">🪪</div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-appleGrey-700 dark:text-white">Initialize Vault</h3>
                  <p className="text-appleGrey-500 max-w-md mx-auto font-medium">
                    You haven't created any identities yet. Generate a new decentralized identity to start issuing and verifying credentials.
                  </p>
                </div>
                <Button 
                  onClick={() => setIsModalOpen(true)}
                  size="lg"
                  className="mt-4"
                >
                  Generate First Identity
                </Button>
              </div>
            )}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Identity Provision">
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-appleGrey-500 uppercase tracking-widest px-1">Identity Name / Alias</label>
            <input 
              type="text" 
              placeholder="e.g. Personal Identity" 
              className="w-full bg-appleGrey-100 dark:bg-white/5 border border-appleGrey-200 dark:border-white/10 rounded-2xl px-5 py-4 text-appleGrey-700 dark:text-white outline-none focus:ring-4 ring-appleBlue-light/10 transition-all font-medium placeholder:text-appleGrey-400"
              value={newDID.alias}
              onChange={(e) => setNewDID({ ...newDID, alias: e.target.value })}
              disabled={isProcessing}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-appleGrey-500 uppercase tracking-widest px-1">Curve Architecture</label>
            <div className="grid grid-cols-2 gap-3">
              {['Secp256k1', 'Ed25519'].map((curve) => (
                <button
                  key={curve}
                  disabled={isProcessing}
                  onClick={() => setNewDID({ ...newDID, curve: curve as any })}
                  className={cn(
                    "py-3 rounded-2xl border-2 font-bold transition-all duration-300",
                    newDID.curve === curve 
                      ? 'border-appleBlue-light bg-appleBlue-light/5 text-appleBlue-light' 
                      : 'border-appleGrey-200 dark:border-white/10 text-appleGrey-400 hover:border-appleGrey-300'
                  )}
                >
                  {curve}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button variant="ghost" className="flex-1" onClick={() => setIsModalOpen(false)} disabled={isProcessing}>Cancel</Button>
            <Button 
              className="flex-1 shadow-lg shadow-appleBlue-light/20" 
              onClick={handleCreateDID}
              disabled={isProcessing || !newDID.alias}
              loading={isProcessing}
            >
              Generate Identity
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

export default DIDs;
