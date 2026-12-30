import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';

type Session = string | null;

type AuthContextType = {
  signIn: () => void;
  signOut: () => void;
  session: Session | null;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading session from storage
  useEffect(() => {
    const loadSession = async () => {
      // Simulate async loading delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('auth_session');
        setSession(stored);
      }
      setIsLoading(false);
    };

    loadSession();
  }, []);

  const signIn = () => {
    const newSession = 'authenticated-user-session';
    setSession(newSession);
    setIsLoading(false);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('auth_session', newSession);
    }
  };

  const signOut = () => {
    setSession(null);
    setIsLoading(false);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('auth_session');
    }
  };

  return (
    <AuthContext.Provider value={{ signIn, signOut, session, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}