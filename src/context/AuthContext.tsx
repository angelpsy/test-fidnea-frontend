import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { setToken, getToken, deleteToken } from '../utils/tokenStorage';
import { User, AuthContextType } from '../types/auth';
import { usersApi } from '../services/users.api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTokens = async () => {
      try {
        const storedAccess = await getToken('accessToken');
        const storedRefresh = await getToken('refreshToken');
        if (storedAccess && storedRefresh) {
          setAccessToken(storedAccess);
          try {
            const user = await usersApi.getCurrent();
            setUser(user);
          } catch (error) {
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
    await setToken('accessToken', access);
    await setToken('refreshToken', refresh);
    setAccessToken(access);

    try {
      const user = await usersApi.getCurrent();
      setUser(user);
    } catch (e) {
      console.error('Failed fetching user profile after login', e);
    }
  };

  const logout = async () => {
    await deleteToken('accessToken');
    await deleteToken('refreshToken');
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
