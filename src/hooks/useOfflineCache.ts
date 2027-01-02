import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  clearOfflineData,
  isEssentialKey,
  restoreOfflineData,
  saveOfflineData,
} from "@/lib/offlineCache";

export function useOfflineCache(userId: string | undefined) {
  const qc = useQueryClient();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") clearOfflineData();
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return;
    restoreOfflineData(qc, userId);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = qc.getQueryCache().subscribe((event) => {
      if (event.type !== "updated" || event.action.type !== "success") return;
      if (!isEssentialKey(event.query.queryKey)) return;
      clearTimeout(timer);
      timer = setTimeout(() => saveOfflineData(qc, userId), 1500);
    });
    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [qc, userId]);
}
