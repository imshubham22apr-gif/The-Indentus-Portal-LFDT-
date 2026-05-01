import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Connection {
  id: string;
  name: string;
  status: 'active' | 'pending';
  icon: string;
}

interface ConnectionState {
  connections: Connection[];
}

const initialState: ConnectionState = {
  connections: [
    { id: '1', name: 'Socious Platform', status: 'active', icon: '🏢' },
    { id: '2', name: 'University Portal', status: 'active', icon: '🎓' },
  ],
};

const connectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    addConnection: (state, action: PayloadAction<Connection>) => {
      state.connections.push(action.payload);
    },
    removeConnection: (state, action: PayloadAction<string>) => {
      state.connections = state.connections.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addConnection, removeConnection } = connectionSlice.actions;
export default connectionSlice.reducer;
