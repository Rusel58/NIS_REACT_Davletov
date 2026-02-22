import { createSlice } from '@reduxjs/toolkit';
import type { User } from '@/entities/user';
import { authApi } from '../api/authApi';

interface AuthState {
  user: User | null;
  token: string | null;
  isInitialized: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
    setCredentials: (state, action: { payload: { user: User; token: string } }) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    setInitialized: (state, action: { payload: boolean }) => {
      state.isInitialized = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
      const { id, username, email, firstName, lastName, gender, image } = action.payload;
      state.user = { id, username, email, firstName, lastName, gender, image };
      state.token = action.payload.accessToken;
    });
    builder.addMatcher(authApi.endpoints.me.matchFulfilled, (state, action) => {
      state.user = action.payload;
    });
    builder.addMatcher(authApi.endpoints.me.matchRejected, (state) => {
      state.user = null;
      state.token = null;
    });
  },
});

export const { logout, setCredentials, setInitialized } = authSlice.actions;
export const authReducer = authSlice.reducer;
