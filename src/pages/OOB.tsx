import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addActivity } from '../store/slices/activitySlice';
import { 
  RefreshCw, 
  Link as LinkIcon, 
  Copy, 
  ShieldCheck, 
  History, 
  Compass,
  AlertTriangle,
  QrCode,
  Globe,
  Lock,
  Zap,
  Power,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { Toast } from '../components/UI/Toast';
import { cn } from '../lib/utils';

const OOB: React.FC = () => {
  const dispatch = useDispatch();
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'info' });
  const [sessionActive, setSessionActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const startSession = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate generation failure
    const isError = Math.random() > 0.9; 
    if (isError) {
      setLoading(false);
      setToast({ show: true, message: 'Vault session establishment failed', type: 'error' });
      return;
    }

    setLoading(false);
    setSessionActive(true);
    setToast({ show: true, message: 'OOB broadcast active!', type: 'success' });
    dispatch(addActivity({
        icon: '📡',
        text: `OOB Broadcast started - awaiting handshake`,
        time: 'Just now',
        category: 'connection',
        status: 'success'
    }));
  };

  const copyUrl = () => {
    navigator.clipboard.writeText('did:prism:oob-invite?uri=https://identus.cloud/invite/8239...');
    setToast({ show: true, message: 'Handshake URL copied to clipboard', type: 'info' });
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-10 animate-fade-in pb-20">
      <section className="flex flex-col gap-2 animate-slide-up">
        <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
          Handshake
        </h1>
        <p className="text-appleGrey-500 dark:text-appleGrey-400 max-w-2xl font-medium">
          Establish first-contact trust using Out-of-Band (OOB) invitations. Secure connection channels are established via anonymous DIDComm handshakes.
        </p>
      </section>

      <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
        {!sessionActive ? (
          <div className="apple-card p-12 flex flex-col items-center text-center space-y-8 overflow-hidden relative">
            <div className="w-24 h-24 rounded-3xl bg-appleBlue-light/10 text-appleBlue-light flex items-center justify-center animate-pulse">
               <Compass size={48} />
            </div>
            
            <div className="space-y-3 z-10">
               <h3 className="text-2xl font-bold text-appleGrey-700 dark:text-white tracking-tight">Ready for Discovery</h3>
               <p className="text-appleGrey-500 max-w-md font-medium">Initialize a public broadcast session to start accepting incoming connection requests from edge agents.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="info" dot>AES-256-GCM</Badge>
                <Badge variant="info" dot>DH-PESSIMISTIC</Badge>
                <Badge variant="info" dot>DIDCOMM-V2</Badge>
            </div>

            <Button 
              onClick={startSession}
              disabled={loading}
              loading={loading}
              size="lg"
              className="px-12 py-6 rounded-2xl shadow-xl shadow-appleBlue-light/20"
            >
              Start Handshake Session
            </Button>
            
            {/* Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
               <div className="w-full h-full border-[40px] border-appleBlue-light rounded-full scale-110"></div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="apple-card p-10 flex flex-col items-center text-center space-y-8 bg-white dark:bg-white/5 border-2 border-appleBlue-light">
                  <div className="w-full aspect-square bg-white rounded-3xl p-6 shadow-inner ring-1 ring-appleGrey-100 flex items-center justify-center relative group">
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=did:prism:oob-invite" 
                      alt="OOB QR Code" 
                      className="w-full h-full rounded-xl transition-all duration-500 group-hover:scale-95"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/40 backdrop-blur-sm rounded-3xl">
                       <Button size="icon" variant="primary" className="shadow-2xl">
                          <ExternalLink size={24} />
                       </Button>
                    </div>
                  </div>

                  <div className="space-y-4 w-full">
                    <div className="flex flex-col items-center">
                       <Badge variant="success" dot className="animate-pulse">Active Broadcast</Badge>
                       <h4 className="text-xl font-bold text-appleGrey-700 dark:text-white mt-4 tracking-tight">Waiting for peer...</h4>
                       <p className="text-xs text-appleGrey-400 font-medium mt-1">Scan QR code using a compatible Agent wallet</p>
                    </div>
                  </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
               <div className="apple-card p-10 flex-1 flex flex-col justify-between">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-appleGrey-100 dark:border-white/10 pb-6">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-green-500/10 text-green-500 flex items-center justify-center">
                              <Globe size={24} />
                           </div>
                           <div className="flex flex-col">
                              <span className="text-lg font-bold text-appleGrey-700 dark:text-white tracking-tight">Public Invitation URI</span>
                              <span className="text-xs text-appleGrey-400 font-medium">MODE: MULTI_USE / PERSISTENT</span>
                           </div>
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest px-1">Raw Invitation Blob</label>
                      <div className="flex items-center gap-2 bg-appleGrey-100 dark:bg-black/30 p-2 rounded-2xl border-2 border-transparent focus-within:border-appleBlue-light transition-all">
                          <code className="text-xs text-appleGrey-500 font-medium truncate flex-1 pl-3 font-mono">
                            did:prism:oob-invite?uri=https://prism.node.local/h823...
                          </code>
                          <Button 
                            variant="secondary"
                            size="icon"
                            className="shrink-0 h-10 w-10"
                            onClick={copyUrl}
                          >
                            <Copy size={16} />
                          </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-5 rounded-3xl bg-appleBlue-light/5 border-2 border-appleBlue-light/10 space-y-2">
                          <Lock size={18} className="text-appleBlue-light" />
                          <h5 className="text-xs font-bold text-appleGrey-700 dark:text-white tracking-tight">Stealth Channel</h5>
                          <p className="text-[10px] text-appleGrey-400 font-medium leading-relaxed">Peer identity remains masked until verified signature exchange.</p>
                       </div>
                       <div className="p-5 rounded-3xl bg-purple-500/5 border-2 border-purple-500/10 space-y-2">
                          <Zap size={18} className="text-purple-500" />
                          <h5 className="text-xs font-bold text-appleGrey-700 dark:text-white tracking-tight">Direct Path</h5>
                          <p className="text-[10px] text-appleGrey-400 font-medium leading-relaxed">Optimized for low-latency peer discovery and routing.</p>
                       </div>
                    </div>
                  </div>

                  <div className="pt-10 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Loader2 className="animate-spin text-appleBlue-light" size={20} />
                        <span className="text-sm font-bold text-appleGrey-500">Live Proxy Listener Active</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        className="text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 gap-2" 
                        onClick={() => setSessionActive(false)}
                      >
                        <Power size={18} />
                        Deactivate session
                      </Button>
                  </div>
               </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-start gap-4 p-6 rounded-3xl border-2 border-orange-500/20 bg-orange-500/5 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <AlertTriangle className="text-orange-500 shrink-0" size={24} />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-appleGrey-700 dark:text-white tracking-tight">Security Advisory: Multi-Use Links</h4>
            <p className="text-xs text-appleGrey-500 font-medium leading-relaxed">
              This session is configured for multiple handshake attempts. For high-security environments, it is recommended to use single-use invitation policies to prevent protocol-level linkability.
            </p>
          </div>
        </div>
      </div>

      <Toast 
         message={toast.message} 
         type={toast.type} 
         isVisible={toast.show} 
         onClose={() => setToast({ ...toast, show: false })} 
      />
    </div>
  );
};

export default OOB;
