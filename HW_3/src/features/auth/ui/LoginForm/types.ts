export interface LoginFormProps {
  onSubmit: (credentials: { username: string; password: string }) => void;
  isLoading: boolean;
  errorMessage: string | null;
}
