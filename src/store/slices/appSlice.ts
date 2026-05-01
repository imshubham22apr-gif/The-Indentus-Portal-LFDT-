import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppState, DID, VerifiableCredential, Connection, ActivityItem, Toast, AgentMode, AppRole } from '../../types';

const initialState: AppState = {
  dids: [
    {
      id: 'did:prism:73c914b43343606f8515783d5bc7556a3190477196a665',
      alias: 'Main Institutional DID',
      status: 'published',
      curve: 'Secp256k1',
      created: '2024-03-15T10:00:00Z',
      txHash: '0x7f8e9a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f',
    },
    {
      id: 'did:prism:1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c',
      alias: 'Personal Edge Agent',
      status: 'local',
      curve: 'Ed25519',
      created: '2024-04-01T08:30:00Z',
      txHash: null,
    }
  ],
  credentials: [
    {
      id: 'vc:1',
      type: 'UniversityDegreeCredential',
      subject: 'BSc Computer Science',
      issuerDid: 'did:prism:issuer_university_001',
      format: 'jwt',
      color: '#60a5fa', // Blue
      issuedAt: '2023-06-20T14:45:00Z',
      rawJwt: 'eyJhbGciOiJFUzI1NksifQ.eyJzdWIiOiJkaWQ6cHJpc206MTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiZGVncmVlIjoiQlNjIn0.signature'
    },
    {
      id: 'vc:2',
      type: 'KYCCredential',
      subject: 'Verified Identity Information',
      issuerDid: 'did:prism:gov_issuer_445',
      format: 'sd-jwt',
      color: '#c084fc', // Purple
      issuedAt: '2024-01-10T09:15:00Z',
      rawJwt: 'eyJhbGciOiJFUzI1NksifQ.eyJzdWIiOiJkaWQ6cHJpc206NDU2IiwidmVyaWZpZWRfYXQiOiIyMDI0LTAxLTA5In0.signature'
    },
    {
      id: 'vc:3',
      type: 'ProfessionalCertificate',
      subject: 'Blockchain Developer Associate',
      issuerDid: 'did:prism:training_center_99',
      format: 'jwt',
      color: '#4ade80', // Green
      issuedAt: '2024-02-28T16:20:00Z',
      rawJwt: 'eyJhbGciOiJFUzI1NksifQ.eyJzdWIiOiJkaWQ6cHJpc206Nzg5IiwiY2VydGlmaWNhdGUiOiJQcm9mZXNzaW9uYWwifQ.signature'
    }
  ],
  connections: [
    {
      id: 'conn:1',
      name: 'Socious Platform',
      peerDid: 'did:prism:socious_peer_id_552',
      status: 'active',
      icon: '🌍'
    },
    {
      id: 'conn:2',
      name: 'University Portal',
      peerDid: 'did:prism:uni_portal_did_991',
      status: 'active',
      icon: '🎓'
    }
  ],
  activity: [
    {
      id: 'act:1',
      icon: 'Key',
      text: 'New DID created: Personal Edge Agent',
      time: '2 hours ago',
      color: '#60a5fa'
    },
    {
      id: 'act:2',
      icon: 'FileCheck',
      text: 'Credential received: KYCCredential',
      time: '1 day ago',
      color: '#c084fc'
    },
    {
      id: 'act:3',
      icon: 'Users',
      text: 'Connection established with Socious Platform',
      time: '3 days ago',
      color: '#4ade80'
    }
  ],
  agentMode: 'edge',
  currentRole: 'holder',
  toasts: []
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    addDID: (state, action: PayloadAction<DID>) => {
      state.dids.unshift(action.payload);
      state.activity.unshift({
        id: `act-${Date.now()}`,
        icon: 'Key',
        text: `New DID created: ${action.payload.alias}`,
        time: 'Just now',
        color: '#60a5fa'
      });
    },
    publishDID: (state, action: PayloadAction<string>) => {
      const did = state.dids.find(d => d.id === action.payload);
      if (did) {
        did.status = 'published';
        did.txHash = `0x${Math.random().toString(16).slice(2, 64)}`;
        state.activity.unshift({
          id: `act-${Date.now()}`,
          icon: 'ShieldCheck',
          text: `DID published to Cardano: ${did.alias}`,
          time: 'Just now',
          color: '#4ade80'
        });
      }
    },
    addCredential: (state, action: PayloadAction<VerifiableCredential>) => {
      state.credentials.unshift(action.payload);
      state.activity.unshift({
        id: `act-${Date.now()}`,
        icon: 'FileCheck',
        text: `Credential received: ${action.payload.type}`,
        time: 'Just now',
        color: '#c084fc'
      });
    },
    addConnection: (state, action: PayloadAction<Connection>) => {
      state.connections.unshift(action.payload);
      state.activity.unshift({
        id: `act-${Date.now()}`,
        icon: 'Users',
        text: `Connection established with ${action.payload.name}`,
        time: 'Just now',
        color: '#4ade80'
      });
    },
    addToast: (state, action: PayloadAction<Omit<Toast, 'id'>>) => {
      state.toasts.push({
        ...action.payload,
        id: `toast-${Date.now()}-${Math.random()}`
      });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    },
    setAgentMode: (state, action: PayloadAction<AgentMode>) => {
      state.agentMode = action.payload;
    },
    setCurrentRole: (state, action: PayloadAction<AppRole>) => {
      state.currentRole = action.payload;
    }
  }
});

export const { 
  addDID, 
  publishDID, 
  addCredential, 
  addConnection, 
  addToast, 
  removeToast, 
  setAgentMode,
  setCurrentRole
} = appSlice.actions;

export default appSlice.reducer;
