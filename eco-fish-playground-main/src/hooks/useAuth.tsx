import { useState, useEffect, createContext, useContext } from "react";
import { authAPI } from "@/lib/api";

interface AppUser {
  id: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: AppUser | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  token: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  loading: true,
  signIn: async () => ({ error: null }),
  signUp: async () => ({ error: null }),
  signOut: async () => {},
  token: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing token on mount
    const storedToken = localStorage.getItem("authToken");
    if (storedToken) {
      try {
        const payload = JSON.parse(atob(storedToken.split(".")[1]));
        setUser({
          id: payload.userId,
          email: payload.email,
          role: payload.role,
        });
        setIsAdmin(payload.role === "admin");
        setToken(storedToken);
      } catch (error) {
        localStorage.removeItem("authToken");
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const data = await authAPI.signin(email, password);
      localStorage.setItem("authToken", data.token);
      setToken(data.token);
      setUser(data.user);
      setIsAdmin(data.user.role === "admin");
      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error("Unknown error") };
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      const data = await authAPI.signup(email, password, "admin");
      localStorage.setItem("authToken", data.token);
      setToken(data.token);
      setUser(data.user);
      setIsAdmin(data.user.role === "admin");
      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error("Unknown error") };
    }
  };

  const signOut = async () => {
    localStorage.removeItem("authToken");
    setUser(null);
    setIsAdmin(false);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, signIn, signUp, signOut, token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
