import { configureStore } from '@reduxjs/toolkit';
import appReducer from './slices/appSlice';
import didReducer from './slices/didSlice';
import credentialReducer from './slices/credentialSlice';
import connectionReducer from './slices/connectionSlice';
import activityReducer from './slices/activitySlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    did: didReducer,
    credential: credentialReducer,
    connection: connectionReducer,
    activity: activityReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
