import {
  createContext,
  type ReactNode,
  useState,
  useEffect,
  useContext,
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
  login: (redirectUri?: string) => void;
  register: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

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
  const [user, setUser] = useState<AuthUser | null>(readUser());
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = !!user; // convert to boolean

  useEffect(() => {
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

    initAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login: () => keycloak.login(),
        register: () => keycloak.register(),
        logout: () => keycloak.logout({ redirectUri: window.location.origin }), // Redirect to home page after logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
