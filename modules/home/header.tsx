import Image from "next/image";
import Link from "next/link";
import UserButton from "../auth/components/user-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Left: Compact Brand Lockup + Clean Nav */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo1.svg"
              alt="OpenIDE Logo"
              width={28}
              height={28}
              priority
              className="shrink-0"
            />
            <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Open<span className="text-[#E93F3F]">IDE</span>
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-5">
            <Link
              href="/dashboard"
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Workspaces
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              GitHub
              <span className="rounded-full border border-[#E93F3F]/30 bg-[#E93F3F]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#E93F3F]">
                v1.0
              </span>
            </Link>
          </nav>
        </div>

        {/* Right: Theme Toggle + User Profile */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
          <UserButton />
        </div>
      </div>
    </header>
  );
}