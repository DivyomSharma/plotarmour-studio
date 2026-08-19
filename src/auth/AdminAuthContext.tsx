import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/lib/supabase";
import { checkIsAdmin } from "@/lib/admin";

/**
 * Real admin authentication over Supabase Auth. Unlike the demo builder
 * `AuthContext`, this reflects an actual session and an `admins`-table check
 * (RLS-enforced). The client guard is defense in depth; RLS is the real
 * boundary — a non-admin session simply gets no rows back.
 */
type Status = "loading" | "signed-out" | "not-admin" | "admin";

interface AdminAuthValue {
  status: Status;
  email: string | null;
  signOut: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const resolve = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;
      if (!active) return;
      if (!session) {
        setEmail(null);
        setStatus("signed-out");
        return;
      }
      setEmail(session.user.email ?? null);
      const admin = await checkIsAdmin();
      if (!active) return;
      setStatus(admin ? "admin" : "not-admin");
    };

    resolve();
    const { data: sub } = supabase.auth.onAuthStateChange(() => resolve());
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setEmail(null);
    setStatus("signed-out");
  };

  return (
    <AdminAuthContext.Provider value={{ status, email, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
