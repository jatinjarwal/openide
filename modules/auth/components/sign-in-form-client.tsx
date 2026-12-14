import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signIn } from "@/auth";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

async function handleGoogleSignIn() {
  "use server";
  await signIn("google", { redirectTo: "/" });
}

async function handleGithubSignIn() {
  "use server";
  await signIn("github", { redirectTo: "/" });
}

const SignInFormClient = () => {
  return (
    <Card
      className={`${inter.className} w-full max-w-sm gap-5 overflow-hidden rounded-2xl border border-[#2E2E36] bg-[#1C1C21] pt-6 pb-0 text-zinc-100 shadow-2xl`}
    >
      <CardHeader className="space-y-1 px-6 py-0">
        <CardTitle className="text-center text-xl font-semibold tracking-tight text-zinc-100">
          Sign in to your workspace
        </CardTitle>
        <CardDescription className="text-center text-[13px] text-zinc-400">
          Continue with your developer account
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-3 px-6 py-0">
        <form action={handleGoogleSignIn}>
          <Button
            type="submit"
            variant="outline"
            className="h-10 w-full cursor-pointer border-[#32323C] bg-[#24242A] text-sm font-medium text-zinc-100 transition-colors hover:border-[#E93F3F]/60 hover:bg-[#2C2C34] hover:text-white"
          >
            <svg className="mr-2.5 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            <span>Continue with Google</span>
          </Button>
        </form>

        <form action={handleGithubSignIn}>
          <Button
            type="submit"
            variant="outline"
            className="h-10 w-full cursor-pointer border-[#32323C] bg-[#24242A] text-sm font-medium text-zinc-100 transition-colors hover:border-[#E93F3F]/60 hover:bg-[#2C2C34] hover:text-white"
          >
            <svg
              className="mr-2.5 h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            <span>Continue with GitHub</span>
          </Button>
        </form>
      </CardContent>

      <CardFooter className="border-t border-[#2E2E36] bg-[#17171C] px-6 py-3.5">
        <p className="w-full text-center text-[11px] leading-relaxed text-zinc-500">
          By continuing, you agree to our{" "}
          <a
            href="#"
            className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 transition-colors hover:text-zinc-200"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 transition-colors hover:text-zinc-200"
          >
            Privacy Policy
          </a>
          .
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignInFormClient;