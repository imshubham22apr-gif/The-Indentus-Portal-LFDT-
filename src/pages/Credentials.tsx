import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { removeCredential } from '../store/slices/credentialSlice';
import { addActivity } from '../store/slices/activitySlice';
import { 
  Award, 
  Trash2, 
  Eye, 
  ShieldCheck, 
  Calendar, 
  User, 
  Search,
  Plus,
  Download,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { Button } from '../components/UI/Button';
import { Badge } from '../components/UI/Badge';
import { Toast } from '../components/UI/Toast';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '../components/UI/Skeleton';
import { cn } from '../lib/utils';

const Credentials: React.FC = () => {
  const navigate = useNavigate();
  const { credentials } = useSelector((state: RootState) => state.credential);
  const dispatch = useDispatch();
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as 'success' | 'error' | 'info' });
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string, name: string) => {
    dispatch(removeCredential(id));
    dispatch(addActivity({ 
      icon: '🗑️', 
      text: `${name} credential removed`, 
      time: 'Just now', 
      category: 'credential' 
    }));
    setToast({ show: true, message: 'Credential removed from wallet', type: 'success' });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-slide-up">
        <div>
          <h1 className="text-4xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
            Wallet
          </h1>
          <p className="text-appleGrey-500 dark:text-appleGrey-400 mt-2 max-w-lg font-medium">
            Your secure vault for verifiable credentials, certifications, and identity assertions.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="gap-2">
            <Download size={18} />
            <span>Backup</span>
          </Button>
          <Button 
            onClick={() => navigate('/issue')}
            className="flex items-center gap-2"
          >
            <Plus size={18} />
            <span>Add Credential</span>
          </Button>
        </div>
      </section>

      <div className="flex flex-col md:flex-row gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
         <div className="flex items-center flex-1 bg-appleGrey-100 dark:bg-white/5 rounded-2xl px-5 py-3 focus-within:ring-4 ring-appleBlue-light/10 transition-all">
            <Search className="text-appleGrey-400 mr-4" size={20} />
            <input 
              type="text" 
              placeholder="Filter credentials by type or issuer..." 
              className="w-full bg-transparent text-sm text-appleGrey-700 dark:text-white outline-none placeholder:text-appleGrey-400 font-medium"
            />
         </div>
         <Button variant="secondary" size="md" className="gap-2">
            <Filter size={18} />
            <span>Filter</span>
         </Button>
      </div>

      <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
        <div className="grid grid-cols-1 gap-4">
          {isLoading ? (
            [1,2,3].map(i => (
              <div key={i} className="apple-card p-6 flex gap-6 items-center">
                <Skeleton className="w-12 h-12 rounded-2xl shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-10 w-24 rounded-full" />
                </div>
              </div>
            ))
          ) : (
            credentials.map((cred) => (
              <div
                key={cred.id}
                className="apple-card p-6 flex flex-col md:flex-row gap-6 items-center group hover:translate-x-1 duration-300"
              >
                <div 
                  className="w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 shadow-sm"
                  style={{ backgroundColor: `${cred.color}15`, border: `1px solid ${cred.color}30` }}
                >
                  <Award style={{ color: cred.color }} size={28} />
                </div>

                <div className="flex flex-col gap-1 flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-3">
                    <h3 className="text-xl font-bold text-appleGrey-700 dark:text-white tracking-tight">
                      {cred.type}
                    </h3>
                    <div className="flex items-center justify-center gap-2">
                      <Badge variant="info">
                        {cred.format}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-green-500 font-bold text-[10px] uppercase tracking-widest bg-green-500/10 px-2 py-1 rounded-full">
                        <CheckCircle2 size={12} />
                        Verified
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-appleGrey-500 font-medium mt-1">
                    <span className="flex items-center gap-1.5"><Calendar size={14} /> Issued: {cred.issuedAt}</span>
                    <span className="flex items-center gap-1.5"><User size={14} /> Subject: {cred.subject.substring(0, 12)}...</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Button variant="secondary" size="sm" className="px-5">
                      View Details
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    onClick={() => handleDelete(cred.id, cred.type)}
                  >
                      <Trash2 size={18} />
                  </Button>
                </div>
              </div>
            ))
          )}
          {!isLoading && credentials.length === 0 && (
            <div className="apple-card py-24 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-appleGrey-100 dark:bg-white/5 flex items-center justify-center text-3xl">📁</div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-appleGrey-700 dark:text-white">Your Wallet is Empty</h3>
                <p className="text-appleGrey-500 max-w-sm mx-auto font-medium">
                  You haven't received any credentials yet. Start by generating an issue request or receiving one from an issuer.
                </p>
              </div>
              <Button 
                onClick={() => navigate('/issue')}
                size="lg"
                className="mt-4 shadow-lg shadow-appleBlue-light/20"
              >
                Issue New Credential
              </Button>
            </div>
          )}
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

export default Credentials;
