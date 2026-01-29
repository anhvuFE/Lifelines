import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import audioReducer from './slices/audioSlice';
import navigationReducer from './slices/navigationSlice';
import contactReducer from './slices/contactSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    audio: audioReducer,
    navigation: navigationReducer,
    contact: contactReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore audio element in state
        ignoredPaths: ['audio.audioElement'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
