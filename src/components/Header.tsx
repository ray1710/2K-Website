import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
      <Link href="/" className="font-semibold tracking-tight">
        2K Badge Boosting
      </Link>
    </header>
  );
}
