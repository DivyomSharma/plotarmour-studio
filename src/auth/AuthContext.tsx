import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * DEMO auth only. This is a client-side role model for previewing the
 * authenticated surfaces — it is NOT security. Production requires server-side
 * authentication and authorization for every protected action (PRD §29.4).
 * No real credentials are ever collected here.
 */
export type Role = "guest" | "builder" | "admin";

export interface AuthUser {
  role: Role;
  name: string;
}

interface AuthContextValue {
  user: AuthUser;
  isAuthed: boolean;
  signIn: (role: Exclude<Role, "guest">) => void;
  signOut: () => void;
}

const GUEST: AuthUser = { role: "guest", name: "" };
const STORAGE_KEY = "pa-demo-auth";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : GUEST;
    } catch {
      return GUEST;
    }
  });

  useEffect(() => {
    try {
      if (user.role === "guest") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      /* ignore */
    }
  }, [user]);

  const signIn = (role: Exclude<Role, "guest">) =>
    setUser({ role, name: role === "admin" ? "Studio Admin (demo)" : "Builder (demo)" });
  const signOut = () => setUser(GUEST);

  return (
    <AuthContext.Provider value={{ user, isAuthed: user.role !== "guest", signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
