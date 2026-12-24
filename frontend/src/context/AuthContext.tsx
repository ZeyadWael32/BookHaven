import {
  createContext,
  type ReactNode,
  useState,
  useEffect,
  useContext,
  useCallback,
  useMemo,
} from "react";
import { initKeycloak, keycloak } from "../auth/keycloak";

export interface AuthUser {
  name: string;
  username: string;
  email?: string;
  roles: string[];
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAdmin: boolean;
  login: (redirectUri?: string) => void;
  register: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// extract user information from Keycloak token
function readUser(): AuthUser | null {
  const token = keycloak.tokenParsed;
  if (!keycloak.authenticated || !token) return null;

  return {
    name: token.name ?? token.preferred_username ?? "Reader",
    username: token.preferred_username ?? "",
    email: token.email,
    roles: token.roles ?? [],
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readUser()); // initialized as null on first render
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = !!user;
  const isAdmin = user?.roles.includes("Admin") ?? false;

  const initAuth = async () => {
    try {
      await initKeycloak();
      setUser(readUser());
    } catch (error) {
      console.error("Failed to initialize Keycloak:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // useEffect to initialize Keycloak when the component mounts
  useEffect(() => {
    initAuth();
  }, []);

  // useCallback to memoize the login, register, and logout functions instead of recreating them on every render, which can cause unnecessary re-renders in components that consume the context.
  const login = useCallback((redirectUri?: string) => {
    keycloak.login({ redirectUri: redirectUri ?? window.location.href });
  }, []);

  const register = useCallback(() => {
    keycloak.register({ redirectUri: window.location.href });
  }, []);

  const logout = useCallback(() => {
    keycloak.logout({ redirectUri: window.location.origin });
  }, []);

  // useMemo to memoize the context value and prevent unnecessary re-renders of components that consume the context when the values haven't changed.
  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoading,
      isAdmin,
      login,
      register,
      logout,
    }),
    [user, isAuthenticated, isLoading, isAdmin, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
