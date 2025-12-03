import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '@/db/api';

interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const loadUser = async () => {
      const currentUser = await authApi.getCurrentUser();
      if (currentUser) {
        setUser({
          id: currentUser.id,
          username: currentUser.email?.split('@')[0] || '',
          email: currentUser.email || '',
          name: currentUser.user_metadata?.name || '',
          role: 'admin', // Will be checked via authApi.isAdmin()
        });
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const result = await authApi.login(email, password);
      if (result.user) {
        setUser({
          id: result.user.id,
          username: result.user.email?.split('@')[0] || '',
          email: result.user.email || '',
          name: result.user.user_metadata?.name || '',
          role: 'admin',
        });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const signOut = async () => {
    await authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
