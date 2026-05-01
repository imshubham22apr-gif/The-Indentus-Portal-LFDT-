import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface ActivityItem {
  id: string;
  icon: string;
  text: string;
  time: string;
  timestamp: number;
  category: 'did' | 'credential' | 'connection' | 'verification' | 'system' | 'other';
  status?: 'success' | 'error';
}

interface ActivityState {
  items: ActivityItem[];
}

const initialState: ActivityState = {
  items: [
    { id: '1', icon: '✔', text: 'DID published to Cardano Preprod testnet', time: '2h ago', timestamp: Date.now() - 7200000, category: 'did', status: 'success' },
    { id: '2', icon: '✔', text: 'ProfessionalCertificate credential received', time: '5h ago', timestamp: Date.now() - 18000000, category: 'credential', status: 'success' },
    { id: '3', icon: '✔', text: 'DIDComm connection established with Socious', time: '1d ago', timestamp: Date.now() - 86400000, category: 'connection', status: 'success' },
    { id: '4', icon: '✔', text: 'KYCCredential offer accepted', time: '2d ago', timestamp: Date.now() - 172800000, category: 'credential', status: 'success' },
    { id: '5', icon: '✔', text: 'primary-identity DID created', time: '3d ago', timestamp: Date.now() - 259200000, category: 'did', status: 'success' },
  ],
};

const activitySlice = createSlice({
  name: 'activity',
  initialState,
  reducers: {
    addActivity: (state, action: PayloadAction<Omit<ActivityItem, 'id'>>) => {
      const item = {
        ...action.payload,
        timestamp: action.payload.timestamp ?? Date.now(),
        id: Math.random().toString(36).substring(7)
      };
      state.items.unshift(item);
      if (state.items.length > 20) state.items = state.items.slice(0, 20);
    },
    clearActivity: (state) => {
      state.items = [];
    }
  },
});

export const { addActivity, clearActivity } = activitySlice.actions;
export default activitySlice.reducer;
