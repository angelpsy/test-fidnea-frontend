export interface User {
  id: string;
  email: string;
}

export interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthModalVisible: boolean;
  isLoading: boolean;
  login: (access: string, refresh: string) => Promise<void>;
  logout: () => Promise<void>;
  showAuthModal: () => void;
  hideAuthModal: () => void;
}
