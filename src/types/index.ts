export type DIDStatus = 'published' | 'local';
export type KeyCurve = 'Secp256k1' | 'Ed25519';
export type VCFormat = 'jwt' | 'sd-jwt' | 'anoncred';
export type ConnectionStatus = 'active' | 'pending';
export type AgentMode = 'edge' | 'cloud';
export type AppRole = 'holder' | 'issuer' | 'verifier';

export interface AppState {
  dids: DID[];
  credentials: VerifiableCredential[];
  connections: Connection[];
  activity: ActivityItem[];
  agentMode: AgentMode;
  currentRole: AppRole;
  toasts: Toast[];
}

export interface DID {
  id: string;
  alias: string;
  status: DIDStatus;
  curve: KeyCurve;
  created: string;
  txHash: string | null;
}

export interface VerifiableCredential {
  id: string;
  type: string;
  subject: string;
  issuerDid: string;
  format: VCFormat;
  color: string;
  issuedAt: string;
  rawJwt: string;
}

export interface Connection {
  id: string;
  name: string;
  peerDid: string;
  status: ConnectionStatus;
  icon: string;
}

export interface ActivityItem {
  id: string;
  icon: string;
  text: string;
  time: string;
  color: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error';
}
