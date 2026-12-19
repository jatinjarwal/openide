import { Button } from "@/components/ui/button";
import { ArrowUpRight, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="relative z-20 mx-auto flex min-h-[calc(100vh-7rem)] max-w-3xl flex-col items-center justify-center px-4 py-6 text-center sm:px-6">
      {/* Compact Product Pill */}
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-zinc-100/80 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
        <Terminal className="h-3.5 w-3.5 text-[#E93F3F]" />
        <span>In-Browser WebContainers &amp; Local Ollama AI</span>
      </div>

      {/* Center Brand Icon with Ambient Crimson Glow */}
      <div className="relative mb-5 flex items-center justify-center">
        <div className="pointer-events-none absolute h-28 w-28 rounded-full bg-[#E93F3F]/20 blur-2xl" />
        <Image
          src="/logo1.svg"
          alt="OpenIDE"
          width={88}
          height={88}
          priority
          className="relative drop-shadow-[0_8px_24px_rgba(233,63,63,0.18)]"
        />
      </div>

      {/* Crisp Headline */}
      <h1 className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-600 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl dark:from-white dark:via-zinc-100 dark:to-zinc-400">
        Code in the Browser with{" "}
        <span className="bg-gradient-to-r from-[#E93F3F] to-rose-400 bg-clip-text text-transparent">
          Local AI
        </span>
      </h1>

      {/* Tightened Description */}
      <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
        OpenIDE spins up full-stack Node.js and React workspaces directly inside
        your browser tab—complete with Monaco Editor, an integrated terminal,
        and private Ollama code intelligence.
      </p>

      {/* Primary & Secondary CTAs Above the Fold */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/dashboard">
          <Button variant="brand" size="default" className="h-10 px-5 text-sm font-medium">
            Get Started
            <ArrowUpRight className="ml-1.5 h-4 w-4" />
          </Button>
        </Link>

        <Link href="/dashboard">
          <Button
            variant="outline"
            size="default"
            className="h-10 border-zinc-300 px-5 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            Open Workspaces
          </Button>
        </Link>
      </div>
    </section>
  );
}