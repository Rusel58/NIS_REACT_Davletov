import { createSlice } from '@reduxjs/toolkit';

export type Theme = 'light' | 'dark';
export type Language = 'ru' | 'en';

interface SettingsState {
  theme: Theme;
  language: Language;
  productsPageSize: number;
}

const initialState: SettingsState = {
  theme: 'light',
  language: 'en',
  productsPageSize: 12,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action: { payload: Theme }) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: { payload: Language }) => {
      state.language = action.payload;
    },
    setProductsPageSize: (state, action: { payload: number }) => {
      state.productsPageSize = Math.max(6, Math.min(30, action.payload));
    },
  },
});

export const { setTheme, setLanguage, setProductsPageSize } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
