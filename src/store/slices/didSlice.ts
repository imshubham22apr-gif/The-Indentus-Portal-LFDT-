import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface DID {
  id: string;
  alias: string;
  curve: 'Secp256k1' | 'Ed25519';
  status: 'published' | 'local';
  txHash: string | null;
  created: string;
}

interface DIDState {
  dids: DID[];
}

const initialState: DIDState = {
  dids: [
    { id: '1', alias: 'primary-identity', curve: 'Secp256k1', status: 'published', txHash: '9e3f1a2b4c5d6e7f8g9h1i2j3k4l5m6n', created: '2026-03-12' },
    { id: '2', alias: 'issuer-did', curve: 'Ed25519', status: 'local', txHash: null, created: '2026-04-01' },
  ],
};

const didSlice = createSlice({
  name: 'did',
  initialState,
  reducers: {
    addDID: (state, action: PayloadAction<DID>) => {
      state.dids.push(action.payload);
    },
    updateDID: (state, action: PayloadAction<DID>) => {
      const index = state.dids.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.dids[index] = action.payload;
      }
    },
  },
});

export const { addDID, updateDID } = didSlice.actions;
export default didSlice.reducer;
