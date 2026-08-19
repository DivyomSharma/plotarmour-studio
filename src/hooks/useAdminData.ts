import { useCallback, useEffect, useState } from "react";
import type { PostgrestError } from "@supabase/supabase-js";

interface State<T> {
  data: T[];
  loading: boolean;
  error: string | null;
}

type Query<T> = () => PromiseLike<{ data: T[] | null; error: PostgrestError | null }>;

/**
 * Runs an admin repository read and tracks loading/error/empty. `refetch` reruns
 * it (e.g. after an action). RLS means a non-admin session yields an empty list
 * or an error, both handled here.
 */
export function useAdminData<T>(query: Query<T>): State<T> & { refetch: () => void } {
  const [state, setState] = useState<State<T>>({ data: [], loading: true, error: null });
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve(query()).then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setState({ data: [], loading: false, error: error.message });
        return;
      }
      setState({ data: data ?? [], loading: false, error: null });
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  return { ...state, refetch };
}
