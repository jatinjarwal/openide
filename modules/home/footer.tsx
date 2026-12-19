import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          &copy; 2026 OpenIDE. All rights reserved.
        </p>

        <Link
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="OpenIDE on GitHub"
          className="text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <FaGithub className="h-4 w-4" />
        </Link>
      </div>
    </footer>
  );
}