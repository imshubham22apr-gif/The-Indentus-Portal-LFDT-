import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { 
  addDID, 
  publishDID, 
  addToast 
} from '../store/slices/appSlice';
import { 
  Badge, 
  Button, 
  Modal, 
  Input, 
  Select 
} from '../components/common';
import { 
  Plus, 
  Copy, 
  ExternalLink, 
  Fingerprint, 
  Search, 
  ShieldAlert,
  Key,
  Database,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { DID, KeyCurve } from '../types';

const MyDIDs = () => {
  const { dids } = useSelector((state: RootState) => state.app);
  const dispatch = useDispatch();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [selectedDID, setSelectedDID] = useState<DID | null>(null);
  
  const [newDID, setNewDID] = useState({
    alias: '',
    curve: 'Secp256k1' as KeyCurve
  });
  
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleCreateDID = () => {
    setIsLoading('create');
    setTimeout(() => {
      const id = `did:prism:${Math.random().toString(16).slice(2, 64)}`;
      dispatch(addDID({
        id,
        alias: newDID.alias || 'Untitled DID',
        status: 'local',
        curve: newDID.curve,
        created: new Date().toISOString(),
        txHash: null
      }));
      dispatch(addToast({ message: 'DID created successfully', type: 'success' }));
      setIsModalOpen(false);
      setIsLoading(null);
      setNewDID({ alias: '', curve: 'Secp256k1' });
    }, 1200);
  };

  const handlePublish = (id: string) => {
    setIsLoading(id);
    setTimeout(() => {
      dispatch(publishDID(id));
      dispatch(addToast({ message: 'DID published on-chain (Preprod)', type: 'success' }));
      setIsLoading(null);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    dispatch(addToast({ message: 'DID copied to clipboard', type: 'success' }));
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 animate-slide-up">
        <div className="relative w-full md:w-[450px] group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-accent-primary transition-colors" />
          <input 
            placeholder="Search identity registry by alias or identifier..." 
            className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/10 rounded-2xl px-12 py-3.5 text-sm text-white outline-none transition-all placeholder:text-slate-600" 
          />
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto py-3.5 px-8 text-xs font-black uppercase tracking-widest shadow-glow-sm">
          <Plus className="w-4 h-4 mr-2" />
          Provision DID
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
        {dids.map((did: DID) => (
          <div key={did.id} className="glass-card p-8 rounded-3xl group relative overflow-hidden transition-all duration-500 hover:bg-white/[0.04]">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-accent-primary/5 blur-3xl transition-all duration-500 group-hover:bg-accent-primary/10" />
            
            <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
              <div className={cn(
                'w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-2xl',
                did.status === 'published' ? 'bg-green-500/10 border-green-500/20 glow-success' : 'bg-amber-500/10 border-amber-500/20 shadow-glow-amber'
              )}>
                <Fingerprint className={cn(
                  'w-8 h-8',
                  did.status === 'published' ? 'text-green-400' : 'text-amber-400'
                )} />
              </div>
              
              <div className="flex-1 min-w-0 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="text-2xl font-black text-white tracking-tight group-hover:text-accent-cyan transition-colors">{did.alias}</h3>
                    <Badge variant={did.status === 'published' ? 'success' : 'warning'} dot className="px-4 py-1 animate-pulse-slow">
                      {did.status === 'published' ? 'On-Chain Protocol' : 'Agent Vault Only'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="font-bold text-[10px] uppercase tracking-widest py-1" onClick={() => copyToClipboard(did.id)}>
                      <Copy className="w-3.5 h-3.5 mr-2" />
                      Copy Alias
                    </Button>
                    <Button variant="outline" size="sm" className="font-bold text-[10px] uppercase tracking-widest py-1" onClick={() => { setSelectedDID(did); setIsDocModalOpen(true); }}>
                      <ExternalLink className="w-3.5 h-3.5 mr-2" />
                      Inspect Document
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-950/50 border border-white/5 rounded-2xl px-5 py-3 group/id">
                    <code className="text-xs text-slate-500 group-hover:text-accent-cyan transition-colors cursor-pointer font-mono break-all" title={did.id}>
                      {did.id}
                    </code>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-accent-purple/20 flex items-center justify-center text-accent-purple">
                        <Key size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Key Curve</span>
                        <span className="text-xs font-bold text-slate-200 uppercase">{did.curve}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-accent-indigo/20 flex items-center justify-center text-accent-indigo">
                        <Clock size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Registry Date</span>
                        <span className="text-xs font-bold text-slate-200">{new Date(did.created).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                    {did.status === 'published' ? (
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                          <Database size={14} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Blockchain Anchor</span>
                          <code className="text-xs font-bold text-green-400 uppercase tracking-tighter truncate max-w-[180px]">{did.txHash}</code>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-500">
                          <ShieldAlert size={14} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black text-amber-500/60 uppercase tracking-widest">Status Alert</span>
                          <span className="text-xs font-bold text-amber-500 uppercase">Awaiting Settlement</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {did.status === 'local' && (
                <div className="shrink-0 flex items-center justify-center w-full md:w-auto">
                  <Button 
                    isLoading={isLoading === did.id} 
                    onClick={() => handlePublish(did.id)}
                    className="w-full md:w-auto py-5 px-8 text-xs font-black uppercase tracking-[0.2em] shadow-glow-sm"
                  >
                     <Plus className="w-4 h-4 mr-2" />
                     Publish CIP-30
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Provision Primary Identity"
        footer={(
          <div className="flex gap-4 w-full">
             <Button variant="outline" className="flex-1 py-4 text-xs font-bold uppercase tracking-widest" onClick={() => setIsModalOpen(false)}>Abort</Button>
             <Button className="flex-1 py-4 text-xs font-black uppercase tracking-widest shadow-glow-md" isLoading={isLoading === 'create'} onClick={handleCreateDID}>Seed Agent Portfolio</Button>
          </div>
        )}
      >
        <div className="space-y-8 pt-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Identity Portfolio Alias</label>
            <Input 
              className="bg-white/5 border-white/10 rounded-xl focus:border-accent-primary py-4 px-5 text-sm"
              value={newDID.alias} 
              onChange={(e) => setNewDID({ ...newDID, alias: e.target.value })}
              placeholder="e.g. Genesis Vault Identifier" 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Master Key Curve</label>
                <div className="relative group/select">
                  <Select 
                    className="bg-white/5 border-white/10 rounded-xl py-4 px-5 text-sm appearance-none"
                    value={newDID.curve} 
                    onChange={(e) => setNewDID({ ...newDID, curve: e.target.value as KeyCurve })}
                  >
                    <option value="Secp256k1">Secp256k1 (Prism Default)</option>
                    <option value="Ed25519">Ed25519 (High Scale)</option>
                  </Select>
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Authentication Schema</label>
                <div className="bg-white/5 border border-white/5 rounded-xl py-4 px-5 text-sm text-slate-600 font-bold">
                   ED25519-COMM-PROTOCOL
                </div>
             </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">Advanced Service Endpoint</label>
            <Input 
              className="bg-white/5 border-white/10 rounded-xl py-4 px-5 text-sm"
              placeholder="didcomm://relay-agent.prism.io/didcomm" 
            />
          </div>
          <div className="bg-accent-primary/5 border border-accent-primary/20 p-6 rounded-2xl space-y-3">
             <div className="flex items-center gap-2 text-accent-primary">
                <ShieldAlert size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Security Protocol Note</span>
             </div>
             <p className="text-xs text-slate-400 leading-relaxed font-medium italic">
                Identity provisioning initializes restricted cryptographic keys within your local enclave. Universal discovery requires an on-chain settlement transaction on the Hyperledger/Cardano registry.
             </p>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isDocModalOpen}
        onClose={() => setIsDocModalOpen(false)}
        title="W3C Manifest Explorer"
      >
        <div className="pt-4 space-y-4">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">JSON-LD Document Resolution</p>
          <pre className="bg-slate-950 border border-white/10 p-8 rounded-3xl text-sm text-accent-cyan overflow-x-auto font-mono whitespace-pre shadow-2xl relative">
            <div className="absolute right-6 top-6 animate-pulse-slow">
              <div className="w-2 h-2 rounded-full bg-accent-cyan shadow-glow-cyan" />
            </div>
{JSON.stringify({
  "@context": [
    "https://www.w3.org/ns/did/v1",
    "https://w3id.org/security/suites/jws-2020/v1"
  ],
  "id": selectedDID?.id,
  "verificationMethod": [
    {
      "id": `${selectedDID?.id}#key-1`,
      "type": "JsonWebKey2020",
      "controller": selectedDID?.id,
      "publicKeyJwk": {
        "kty": "OKP",
        "crv": selectedDID?.curve === 'Ed25519' ? "Ed25519" : "secp256k1",
        "x": "abc123xyz789..."
      }
    }
  ],
  "authentication": [
    `${selectedDID?.id}#key-1`
  ],
  "assertionMethod": [
    `${selectedDID?.id}#key-1`
  ]
}, null, 2)}
          </pre>
          <div className="flex justify-end pt-4 border-t border-white/5">
             <div className="flex items-center gap-2 text-accent-cyan font-black text-[10px] uppercase tracking-[0.2em]">
               <Fingerprint size={16} className="shadow-glow-cyan" /> 
               Identifier Resolved Successfully
             </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyDIDs;
