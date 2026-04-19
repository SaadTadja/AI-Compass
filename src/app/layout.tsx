import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Model Compass | Compare the Best LLMs",
  description: "A comprehensive platform to compare AI models like GPT-4, Claude 3, and Gemini. Evaluate performance, cost, and capabilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, "min-h-screen bg-background antialiased selection:bg-primary selection:text-primary-foreground")}>
        <div className="relative flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center">
              <div className="mr-4 hidden md:flex">
                <a className="mr-6 flex items-center space-x-2" href="/">
                  <span className="hidden font-bold sm:inline-block">
                    AI Model Compass
                  </span>
                </a>
                <nav className="flex items-center gap-6 text-sm">
                  <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#models">Models</a>
                  <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#comparison">Benchmarks</a>
                  <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="#news">News</a>
                </nav>
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
