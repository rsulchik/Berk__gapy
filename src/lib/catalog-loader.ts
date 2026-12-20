import { createServerFn } from "@tanstack/react-start";

import { readCatalogChanges } from "@/lib/live-catalog";
import type { PublicSupabaseConfig } from "@/lib/supabase-config";

export const loadInitialCatalog = createServerFn({ method: "GET" }).handler(
  async ({ context }) => {
    const { gapyCatalogSupabase } = (context ?? {}) as {
      gapyCatalogSupabase?: PublicSupabaseConfig | null;
    };
    // The local workbook is a valid catalog on its own. If Supabase is not
    // configured or its optional change table is unavailable, render it and
    // continue without live overrides instead of blanking the catalog.
    if (gapyCatalogSupabase === null || !gapyCatalogSupabase) return [];
    try {
      return await readCatalogChanges(gapyCatalogSupabase);
    } catch {
      return [];
    }
  },
);
