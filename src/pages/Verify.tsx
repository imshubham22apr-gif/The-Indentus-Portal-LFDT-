import React, { useState } from 'react';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { cn } from '../lib/utils';
import { useDispatch } from 'react-redux';
import { addActivity } from '../store/slices/activitySlice';
import { 
  FileCheck, 
  Upload, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Loader2,
  ShieldCheck,
  Activity,
  ArrowRight
} from 'lucide-react';

interface VerificationStep {
  label: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  errorLabel?: string;
}

const Verify: React.FC = () => {
  const dispatch = useDispatch();
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);
  const [steps, setSteps] = useState<VerificationStep[]>([]);

  const startVerification = async () => {
    setIsVerifying(true);
    setResult(null);
    
    const initialSteps: VerificationStep[] = [
      { label: 'Verifying digital signature', status: 'processing' },
      { label: 'Resolving issuer decentralized ID', status: 'pending' },
      { label: 'Checking blockchain proof', status: 'pending' },
      { label: 'Verifying revocation status', status: 'pending' },
    ];
    
    setSteps(initialSteps);

    const errorChance = Math.random() > 0.8; 
    const errorStepIdx = errorChance ? Math.floor(Math.random() * 4) : -1;
    
    const labels = [
        ['Signature verified', 'Signature invalid'],
        ['Issuer resolved', 'Issuer not found'],
        ['On-chain proof verified', 'Ledger proof missing'],
        ['Credential not revoked', 'Credential revoked']
    ];

    for (let i = 0; i < initialSteps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800));
        
        if (i === errorStepIdx) {
            setSteps(prev => prev.map((s, idx) => 
                idx === i ? { ...s, status: 'error', label: labels[i][1] } : s
            ));
            setIsVerifying(false);
            setResult('error');
            dispatch(addActivity({
                icon: '✖',
                text: `Verification failed: ${labels[i][1]}`,
                time: 'Just now',
                category: 'verification',
                status: 'error'
            }));
            return;
        }

        setSteps(prev => prev.map((s, idx) => 
            idx === i ? { ...s, status: 'success', label: labels[i][0] } : 
            idx === i + 1 ? { ...s, status: 'processing' } : s
        ));
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    setIsVerifying(false);
    setResult('success');
    dispatch(addActivity({
        icon: '✔',
        text: `Credential verified successfully`,
        time: 'Just now',
        category: 'verification',
        status: 'success'
    }));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10 animate-fade-in pb-20">
      <section className="flex flex-col gap-2 animate-slide-up">
        <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
          Verifier Tool
        </h1>
        <p className="text-appleGrey-500 dark:text-appleGrey-400 max-w-2xl font-medium">
          Upload a verifiable presentation to validate its authenticity, integrity, and current status on the network.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="apple-card p-8 group overflow-hidden">
            <h3 className="text-sm font-bold text-appleGrey-500 uppercase tracking-widest mb-6 px-1">Source Payload</h3>
            
            <div className="relative">
              <div 
                className={cn(
                  "w-full h-48 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-500",
                  "cursor-pointer bg-appleGrey-100 dark:bg-appleGrey-700/30",
                  "hover:bg-appleBlue-light/5 hover:border-appleBlue-light hover:shadow-lg hover:shadow-appleBlue-light/5"
                )}
                onClick={!isVerifying ? startVerification : undefined}
              >
                 <div className="w-16 h-16 rounded-2xl bg-white dark:bg-white/10 shadow-sm flex items-center justify-center text-appleBlue-light group-hover:scale-110 transition-transform duration-500">
                    <Upload size={28} />
                 </div>
                 <p className="text-sm font-bold text-appleGrey-700 dark:text-white mt-4">Drop JSON Payload</p>
                 <p className="text-xs text-appleGrey-400 font-medium mt-1">Select from local storage</p>
              </div>
            </div>

            <Button 
               variant={result === 'error' ? 'danger' : 'primary'}
               className="w-full mt-6 rounded-2xl py-6 gap-3 shadow-lg shadow-appleBlue-light/20"
               onClick={startVerification}
               disabled={isVerifying}
               loading={isVerifying}
            >
               {result === 'error' ? 'Restart Process' : 'Execute Verification'}
            </Button>
          </div>

          <div className="apple-card p-6 bg-appleBlue-light/5 border-appleBlue-light/20">
             <div className="flex items-center gap-3 text-appleBlue-light">
                <ShieldCheck size={20} />
                <span className="text-sm font-bold">Trusted Network Environment</span>
             </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
           <div className="apple-card p-8 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-bold text-appleGrey-500 uppercase tracking-widest px-1">Verification Stream</h3>
                <Badge variant={isVerifying ? 'info' : result === 'success' ? 'success' : result === 'error' ? 'error' : 'neutral'}>
                  {isVerifying ? 'In Progress' : result === 'success' ? 'Verified' : result === 'error' ? 'Failed' : 'Idle'}
                </Badge>
              </div>

              <div className="flex-1 space-y-4">
                {!steps.length && !result && (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30 space-y-4">
                    <Activity size={48} className="animate-pulse" />
                    <p className="text-sm font-bold">Awaiting Input Signal...</p>
                  </div>
                )}
                
                <div className="space-y-3">
                  {steps.map((step, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-2xl transition-all duration-500 border-2",
                        step.status === 'success' ? 'bg-green-500/5 border-green-500/20 text-green-600' :
                        step.status === 'error' ? 'bg-red-500/5 border-red-500/20 text-red-600' :
                        step.status === 'processing' ? 'bg-appleBlue-light/5 border-appleBlue-light/20 text-appleBlue-light' :
                        'bg-appleGrey-50 dark:bg-white/5 border-transparent text-appleGrey-400'
                      )}
                    >
                      <div className="shrink-0">
                        {step.status === 'success' ? <CheckCircle2 size={20} /> :
                         step.status === 'error' ? <XCircle size={20} /> :
                         step.status === 'processing' ? <Loader2 size={20} className="animate-spin" /> :
                         <div className="w-5 h-5 rounded-full border-2 border-current opacity-20" />}
                      </div>
                      <span className="text-sm font-bold flex-1">{step.label}</span>
                      {step.status === 'success' && <Badge variant="success">OK</Badge>}
                    </div>
                  ))}
                </div>

                {result === 'success' && (
                  <div className="mt-8 pt-8 border-t border-appleGrey-200 dark:border-white/10 space-y-6 animate-scale-up">
                    <div className="bg-green-500 text-white p-6 rounded-3xl flex items-center justify-between shadow-xl shadow-green-500/20">
                      <div>
                        <h4 className="text-lg font-bold">Status: Presentation Valid</h4>
                        <p className="text-white/80 text-xs font-medium mt-1">Proof has been verified on the Cardano ledger.</p>
                      </div>
                      <CheckCircle2 size={40} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 rounded-2xl bg-appleGrey-100 dark:bg-white/5 space-y-1">
                          <span className="text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest">Issuer Reference</span>
                          <p className="text-xs font-bold text-appleGrey-700 dark:text-white truncate">did:prism:0x72a..912</p>
                       </div>
                       <div className="p-4 rounded-2xl bg-appleGrey-100 dark:bg-white/5 space-y-1">
                          <span className="text-[10px] font-bold text-appleGrey-400 uppercase tracking-widest">Contract Schema</span>
                          <p className="text-xs font-bold text-appleGrey-700 dark:text-white">MEMBERSHIP_V1.3</p>
                       </div>
                    </div>
                  </div>
                )}

                {result === 'error' && (
                  <div className="mt-8 p-6 bg-red-500/10 border-2 border-red-500/20 rounded-3xl text-center space-y-2 animate-shake">
                    <h4 className="text-lg font-bold text-red-600">Verification Failure</h4>
                    <p className="text-sm text-red-500/80 font-medium">The provided proof was rejected. Please check signature integrity.</p>
                  </div>
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Verify;
