// Placeholder only — not gated by auth yet. Clerk vs NextAuth is
// still undecided (see CLAUDE.md). Don't build real admin logic
// against either provider until that's picked.
export default function AdminHome() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Orders dashboard placeholder — no auth wired up yet.
      </p>
    </main>
  );
}
