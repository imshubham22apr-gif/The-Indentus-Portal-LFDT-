import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Credential {
  id: string;
  type: string;
  subject: string;
  format: 'JWT-VC' | 'SD-JWT' | 'AnonCred';
  color: string;
  issuedAt: string;
}

interface CredentialState {
  credentials: Credential[];
}

const initialState: CredentialState = {
  credentials: [
    { id: '1', type: 'UniversityDegreeCredential', subject: 'BSc Computer Science', format: 'JWT-VC', color: '#60a5fa', issuedAt: '2024-06-15' },
    { id: '2', type: 'KYCCredential', subject: 'Identity Verified', format: 'SD-JWT', color: '#c084fc', issuedAt: '2025-01-10' },
    { id: '3', type: 'ProfessionalCertificate', subject: 'TypeScript Developer', format: 'JWT-VC', color: '#4ade80', issuedAt: '2025-11-20' },
  ],
};

const credentialSlice = createSlice({
  name: 'credential',
  initialState,
  reducers: {
    addCredential: (state, action: PayloadAction<Credential>) => {
      state.credentials.push(action.payload);
    },
    removeCredential: (state, action: PayloadAction<string>) => {
      state.credentials = state.credentials.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addCredential, removeCredential } = credentialSlice.actions;
export default credentialSlice.reducer;
