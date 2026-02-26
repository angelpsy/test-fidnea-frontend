import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

interface User {
  id: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthModalVisible: boolean;
  isLoading: boolean;
  login: (access: string, refresh: string) => Promise<void>;
  logout: () => Promise<void>;
  showAuthModal: () => void;
  hideAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTokens = async () => {
      try {
        const storedAccess = await SecureStore.getItemAsync('accessToken');
        const storedRefresh = await SecureStore.getItemAsync('refreshToken');
        if (storedAccess && storedRefresh) {
          setAccessToken(storedAccess);
          try {
            // Fetch current user details since token parsing might only give ID.
            const response = await api.get('/users/current', {
              headers: { Authorization: `Bearer ${storedAccess}` },
            });
            setUser(response.data);
          } catch (error) {
            // If failed (e.g., token expired), interceptor might try to refresh it
            // Assuming interceptor handles it, but if it ultimately fails, user state remains null
            console.log('Failed to fetch user initially');
          }
        }
      } catch (error) {
        console.error('Error loading tokens', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTokens();
  }, []);

  const login = async (access: string, refresh: string) => {
    await SecureStore.setItemAsync('accessToken', access);
    await SecureStore.setItemAsync('refreshToken', refresh);
    setAccessToken(access);

    // Attempt fetching user after successful login
    try {
      const response = await api.get('/users/current', {
        headers: { Authorization: `Bearer ${access}` },
      });
      setUser(response.data);
    } catch (e) {
      console.error('Failed fetching user profile after login', e);
    }
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    setAccessToken(null);
    setUser(null);
  };

  const showAuthModal = () => setIsAuthModalVisible(true);
  const hideAuthModal = () => setIsAuthModalVisible(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthModalVisible,
        isLoading,
        login,
        logout,
        showAuthModal,
        hideAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
