export { settingsReducer, setTheme, setLanguage, setProductsPageSize } from './model/settingsSlice';
export type { Theme, Language } from './model/settingsSlice';
export { selectTheme, selectLanguage, selectProductsPageSize } from './model/selectors';
export { ThemeSwitcher, LanguageSwitcher, PageSizeSetting } from './ui';
