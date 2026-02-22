import type { RootState } from '@/app/store';

export const selectTheme = (state: RootState) => state.settings.theme;
export const selectLanguage = (state: RootState) => state.settings.language;
export const selectProductsPageSize = (state: RootState) => state.settings.productsPageSize;
