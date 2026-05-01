import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCredential } from '../store/slices/credentialSlice';
import { addActivity } from '../store/slices/activitySlice';
import type { RootState } from '../store';
import { 
  Check, 
  ChevronRight, 
  ArrowLeft, 
  User, 
  FileText, 
  Lock, 
  ShieldCheck, 
  Sparkles,
  Zap,
  Fingerprint,
  Cpu,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { StepTracker } from '../components/UI/StepTracker';
import { Toast } from '../components/UI/Toast';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const IssueVC: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dids } = useSelector((state: RootState) => state.did);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'info' });

  const [formData, setFormData] = useState({
    subject: '',
    type: 'MembershipCredential',
    issuer: dids[0]?.alias || 'Primary Identity',
    format: 'JWT-VC' as 'JWT-VC' | 'SD-JWT' | 'AnonCred',
  });

  const steps = [
    { id: 1, label: 'Type' },
    { id: 2, label: 'Identity' },
    { id: 3, label: 'Sign' },
    { id: 4, label: 'Done' },
  ];

  const handleIssue = async () => {
    if (!formData.subject.startsWith('did:')) {
      setToast({ show: true, message: 'Invalid recipient DID format', type: 'error' });
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const signingError = Math.random() > 0.9; 
    if (signingError) {
      setLoading(false);
      setToast({ show: true, message: 'Cryptographic sync failed', type: 'error' });
      dispatch(addActivity({
        icon: '✖',
        text: `Issuance failed for ${formData.type}`,
        time: 'Just now',
        category: 'credential',
        status: 'error'
      }));
      return;
    }

    const newCred = {
      id: Math.random().toString(36).substring(7),
      type: formData.type,
      subject: formData.subject,
      format: formData.format,
      color: '#' + Math.floor(Math.random()*16777215).toString(16),
      issuedAt: new Date().toISOString().split('T')[0],
    };

    dispatch(addCredential(newCred));
    dispatch(addActivity({
      icon: '✨',
      text: `Issued ${formData.type} successfully`,
      time: 'Just now',
      category: 'credential',
      status: 'success'
    }));

    setLoading(false);
    setStep(4);
    setToast({ show: true, message: 'Credential signature anchored!', type: 'success' });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-10 animate-fade-in pb-20">
      <section className="flex flex-col gap-2 animate-slide-up">
        <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
          Issue Credential
        </h1>
        <p className="text-appleGrey-500 dark:text-appleGrey-400 max-w-2xl font-medium">
          Generate secure, verifiable identity assertions signed by your decentralized keys.
        </p>
      </section>

      <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
        <StepTracker steps={steps} currentStep={step} />
      </div>

      <div className="relative animate-slide-up" style={{ animationDelay: '200ms' }}>
          {step === 1 && (
            <div className="apple-card p-8 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-600 flex items-center justify-center">
                      <FileText size={18} />
                   </div>
                   <h3 className="text-lg font-bold text-appleGrey-700 dark:text-white">Select Credential Type</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['MembershipCredential', 'EmployeeBadge', 'AccessPass', 'CustomType'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, type: type as any })}
                      className={cn(
                        "p-6 text-left rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between h-32 relative overflow-hidden group",
                        formData.type === type 
                          ? 'border-appleBlue-light bg-appleBlue-light/5 text-appleBlue-light shadow-lg shadow-appleBlue-light/10' 
                          : 'border-appleGrey-200 dark:border-white/5 dark:bg-white/5 text-appleGrey-400 hover:border-appleGrey-300'
                      )}
                    >
                      <span className="text-base font-bold tracking-tight z-10">{type}</span>
                      <ShieldCheck size={40} className={cn(
                        "absolute -right-2 -bottom-2 transition-all duration-500",
                        formData.type === type ? "scale-100 opacity-20" : "scale-50 opacity-0 group-hover:opacity-5"
                      )} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="pt-6 flex justify-end">
                <Button onClick={() => setStep(2)} className="gap-2 group">
                  Next Step
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="apple-card p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-appleGrey-700 dark:text-white">
                   <div className="w-8 h-8 rounded-full bg-appleBlue-light/10 text-appleBlue-light flex items-center justify-center">
                      <User size={18} />
                   </div>
                   <h3 className="text-lg font-bold">Recipient Identity</h3>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-appleGrey-400 uppercase tracking-widest px-1">Receiver's DID Identifier</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="did:prism:..." 
                      className="w-full bg-appleGrey-100 dark:bg-white/5 border border-appleGrey-200 dark:border-white/10 rounded-2xl px-5 py-4 text-appleGrey-700 dark:text-white outline-none focus:ring-4 ring-appleBlue-light/10 transition-all font-medium placeholder:text-appleGrey-400"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                    {!formData.subject.startsWith('did:') && formData.subject.length > 0 && (
                      <p className="text-red-500 text-[10px] font-bold mt-2 px-1 flex items-center gap-1">
                        <AlertCircle size={10} /> Must start with did:
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <label className="text-xs font-bold text-appleGrey-400 uppercase tracking-widest px-1">Cryptographic Format</label>
                  <div className="flex gap-4">
                    {['JWT-VC', 'SD-JWT', 'AnonCred'].map((format) => (
                      <button
                        key={format}
                        onClick={() => setFormData({ ...formData, format: format as any })}
                        className={cn(
                          "px-6 py-2 rounded-full border-2 text-xs font-bold transition-all duration-300",
                          formData.format === format 
                            ? 'border-appleBlue-light bg-appleBlue-light/5 text-appleBlue-light' 
                            : 'border-appleGrey-200 dark:border-white/10 text-appleGrey-400'
                        )}
                      >
                        {format}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6 justify-between items-center bg-appleGrey-50 dark:bg-white/5 -mx-8 -mb-8 p-8 rounded-b-2xl">
                <Button variant="ghost" onClick={() => setStep(1)} className="gap-2">
                  <ArrowLeft size={18} />
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="gap-2">
                  Review Signature
                  <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="apple-card p-8 space-y-8 overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-appleBlue-light text-white flex items-center justify-center shadow-lg shadow-appleBlue-light/20">
                        <Lock size={16} />
                     </div>
                     <h3 className="text-lg font-bold text-appleGrey-700 dark:text-white">Transaction Manifest</h3>
                  </div>
                  <Badge variant="warning">Awaiting Signature</Badge>
                </div>
                
                <div className="space-y-4">
                   <div className="bg-appleGrey-100 dark:bg-appleGrey-700/50 rounded-3xl p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-appleGrey-400 uppercase tracking-widest">Authorized Issuer</span>
                          <div className="flex items-center gap-2 text-appleGrey-700 dark:text-white font-bold">
                             <Fingerprint size={16} className="text-appleBlue-light" />
                             {formData.issuer}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-appleGrey-400 uppercase tracking-widest">Protocol Standard</span>
                          <div className="flex items-center gap-2 text-appleGrey-700 dark:text-white font-bold">
                             <Cpu size={16} className="text-appleGrey-400" />
                             {formData.format}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2 pt-4 border-t border-appleGrey-200 dark:border-white/10">
                        <span className="text-[10px] font-black text-appleGrey-400 uppercase tracking-widest">Recipient Fingerprint</span>
                        <div className="bg-appleGrey-200 dark:bg-black/30 rounded-2xl p-4 font-mono text-xs text-appleGrey-500 break-all leading-relaxed">
                          {formData.subject || 'ERROR_NULL_IDENTIFIER'}
                        </div>
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 pt-4 justify-between items-center -mx-8 -mb-8 p-8 bg-appleGrey-50 dark:bg-white/5 rounded-b-2xl">
                  <Button variant="ghost" onClick={() => setStep(2)}>Revise</Button>
                  <Button 
                    variant="primary"
                    onClick={handleIssue}
                    disabled={loading}
                    loading={loading}
                    className="px-8 shadow-lg shadow-appleBlue-light/20 gap-2"
                  >
                    <Send size={18} />
                    Execute Issuance
                  </Button>
                </div>
            </div>
          )}

          {step === 4 && (
            <div className="apple-card p-12 text-center space-y-8 overflow-hidden animate-scale-up">
              <div className="relative inline-flex flex-col items-center">
                 <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-green-500/30 mb-8 animate-pulse">
                    <Check size={48} strokeWidth={3} />
                 </div>
                 <h2 className="text-3xl font-bold text-appleGrey-700 dark:text-white tracking-tight">Issuance Verified</h2>
                 <p className="text-appleGrey-500 max-w-sm font-medium mt-3 leading-relaxed">
                   The cryptographic signature has been anchored successfully. The credential is now available in the recipient's wallet.
                 </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center">
                 <Button onClick={() => navigate('/credentials')} variant="secondary" className="px-8">View Records</Button>
                 <Button onClick={() => {
                   setStep(1);
                   setFormData({ ...formData, subject: '' });
                 }} className="px-8">Issue Another</Button>
              </div>
            </div>
          )}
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

export default IssueVC;
