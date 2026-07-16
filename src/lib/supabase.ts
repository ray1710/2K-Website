import { createClient } from "@supabase/supabase-js";

// Browser/client-safe Supabase client. Only use for things that
// belong client-side (e.g. storage/public reads) — real data
// access for orders should go through Prisma + server code, not
// this client, since it only has the anon key.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);
