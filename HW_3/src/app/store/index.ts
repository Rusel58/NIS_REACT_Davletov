import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { baseApi } from '@/shared/api';
import { authReducer } from '@/features/auth';
import { settingsReducer } from '@/features/settings';
import '@/features/auth/api/authApi';
import '@/features/products/api/productsApi';

const resetAuthInitializedTransform = {
  in: (state: unknown) => {
    if (state && typeof state === 'object' && state !== null && 'auth' in state) {
      const auth = (state as Record<string, unknown>).auth;
      if (auth && typeof auth === 'object') {
        return { ...(state as Record<string, unknown>), auth: { ...auth, isInitialized: false } };
      }
    }
    return state;
  },
  out: (state: unknown) => state,
};

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'settings'],
  transforms: [resetAuthInitializedTransform as import('redux-persist').Transform],
};

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  settings: settingsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export { useAppDispatch, useAppSelector, useAppStore } from './hooks';
