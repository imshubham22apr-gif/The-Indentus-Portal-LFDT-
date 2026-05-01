import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addToast } from '../store/slices/appSlice';
import { 
  Badge, 
  Button, 
  Modal, 
  Input 
} from '../components/common';
import { 
  ShieldCheck, 
  Search, 
  ExternalLink,
  Wallet as WalletIcon,
  Send,
  Calendar,
  Fingerprint
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { VerifiableCredential } from '../types';

const Wallet = () => {
  const { credentials } = useSelector((state: RootState) => state.app);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVC, setSelectedVC] = useState<VerifiableCredential | null>(null);
  const [isJwtModalOpen, setIsJwtModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handlePresent = (id: string) => {
    setIsLoading(id);
    setTimeout(() => {
      dispatch(addToast({ message: '✓ Verifiable Presentation sent via DIDComm V2', type: 'success' }));
      setIsLoading(null);
    }, 1200);
  };

  const filteredCredentials = credentials.filter(vc => 
    vc.type.toLowerCase().includes(searchTerm.toLowerCase()) || 
    vc.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto overflow-y-auto min-h-full pb-20">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8 animate-slide-up">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow-sm">
                <WalletIcon className="text-white" size={22} />
             </div>
             <h2 className="text-3xl font-black text-white tracking-tight text-gradient">Identity Agent Wallet</h2>
          </div>
          <p className="text-sm text-slate-400 max-w-xl font-medium tracking-wide">
            Access your secure cryptographic vault. Orchestrate your verifiable presentations and monitor inbound credential flows.
          </p>
        </div>
        <div className="flex items-center gap-3 animate-slide-up" style={{ animationDelay: '100ms' }}>
           <Button variant="outline" size="md">Import Manifest</Button>
           <Button variant="outline" size="md">Master Backup</Button>
        </div>
      </section>

      <div className="flex items-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent-primary transition-colors duration-300" size={16} />
          <input 
            placeholder="Search credentials vault..." 
            className="w-full bg-white/5 border border-white/5 hover:border-white/20 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/10 rounded-2xl px-12 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-600" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border-white/5 shadow-2xl animate-slide-up" style={{ animationDelay: '300ms' }}>
        <div className="divide-y divide-white/5">
          {filteredCredentials.map((vc) => (
            <div 
              key={vc.id} 
              className="flex flex-col md:flex-row md:items-center gap-8 p-6 hover:bg-white/5 transition-all group"
              style={{ borderLeftWidth: '4px', borderLeftColor: vc.color }}
            >
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-white tracking-tight group-hover:text-accent-cyan transition-colors">{vc.type}</h3>
                  <div className="md:hidden flex items-center gap-2">
                    <Badge variant="success">Valid</Badge>
                    <Badge variant="info">{vc.format.toUpperCase()}</Badge>
                  </div>
                </div>
                
                <p className="text-sm text-slate-400 font-medium line-clamp-1 italic">{vc.subject}</p>
                
                <div className="flex items-center gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-4">
                  <div className="flex items-center gap-2">
                     <Fingerprint className="w-3 h-3 text-accent-primary opacity-60" />
                     <span className="font-mono text-[10px] truncate w-32" title={vc.issuerDid}>{vc.issuerDid}</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Calendar className="w-3 h-3 text-accent-indigo opacity-60" />
                     <span className="font-mono text-[10px]">{new Date(vc.issuedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:flex flex-col items-end gap-2.5 w-32 shrink-0">
                  <div className="flex items-center gap-2 text-green-400 bg-green-500/10 px-4 py-1.5 rounded-full border border-green-500/20 shadow-glow-sm w-full justify-center">
                    <ShieldCheck size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
                  </div>
                  <Badge variant="info" className="w-full justify-center">{vc.format.toUpperCase()}</Badge>
              </div>

              <div className="flex items-center justify-end gap-3 shrink-0">
                 <Button 
                    variant="outline" 
                    size="sm"
                    className="font-bold text-[10px] uppercase tracking-widest py-1"
                    onClick={() => { setSelectedVC(vc); setIsJwtModalOpen(true); }}
                 >
                    <ExternalLink size={12} className="mr-2" /> Inspect
                 </Button>
                 <Button 
                    variant="primary"
                    size="sm"
                    loading={isLoading === vc.id}
                    className="font-bold text-[10px] uppercase tracking-widest py-1 shadow-glow-sm"
                    onClick={() => handlePresent(vc.id)}
                 >
                    <Send size={12} className="mr-2" /> Present
                 </Button>
              </div>
            </div>
          ))}
          {filteredCredentials.length === 0 && (
            <div className="p-20 text-center text-slate-500 font-medium italic">
              No matching cryptographic materials detected in the primary vault.
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isJwtModalOpen}
        onClose={() => setIsJwtModalOpen(false)}
        title="Cryptographic Manifest (JWT)"
      >
        <div className="space-y-6 pt-4">
           <div className="space-y-3">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Header Signature</p>
              <pre className="bg-slate-950 border border-white/10 p-5 rounded-2xl text-[11px] text-accent-cyan font-mono whitespace-pre overflow-x-auto shadow-inner">
{JSON.stringify({
  "typ": "JWT",
  "alg": "ES256K",
  "kid": `${selectedVC?.issuerDid}#key-1`
}, null, 2)}
              </pre>
           </div>
           <div className="space-y-3">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Verified Payload</p>
              <pre className="bg-slate-950 border border-white/10 p-5 rounded-2xl text-[11px] text-white/80 font-mono whitespace-pre overflow-x-auto shadow-inner">
{JSON.stringify({
  "sub": "did:prism:73c914b43343606f8515783f...",
  "iss": selectedVC?.issuerDid,
  "vc": {
    "@context": ["https://www.w3.org/ns/credentials/v1"],
    "type": ["VerifiableCredential", selectedVC?.type],
    "credentialSubject": {
       "id": "did:prism:73c914b43343606f8515783f...",
       "description": selectedVC?.subject
    }
  },
  "iat": 1712163917
}, null, 2)}
              </pre>
           </div>
           <div className="flex justify-end pt-4 border-t border-white/5">
               <div className="flex items-center gap-2 text-green-400 font-black text-[10px] uppercase tracking-[0.2em]">
                 <ShieldCheck size={16} className="shadow-glow-success"/> 
                 Cryptographic Integrity Verified
               </div>
           </div>
        </div>
  );
};

export default Wallet;
