import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Link2, BarChart3, Zap, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28 gap-8 bg-gradient-to-b from-background to-muted/40">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
          <Zap className="size-3.5 text-[#6c47ff]" />
          Fast, free &amp; reliable URL shortening
        </div>

        <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight">
          Shorten Your Links,{" "}
          <span className="text-[#6c47ff]">Amplify Your Reach</span>
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
          Transform long, unwieldy URLs into clean, shareable short links in
          seconds — and track every click with built-in analytics.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <SignUpButton mode="modal">
            <Button
              size="lg"
              className="rounded-full px-8 bg-[#6c47ff] text-white hover:bg-[#5a3dd4]"
            >
              Get Started for Free
            </Button>
          </SignUpButton>
          <SignInButton mode="modal">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              Sign In
            </Button>
          </SignInButton>
        </div>
      </section>

      {/* Features */}
      <section className="flex flex-col items-center px-6 py-24 gap-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Everything you need to manage your links
          </h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-lg mx-auto">
            A simple yet powerful toolkit built for creators, marketers, and
            developers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {/* Feature 1 */}
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#6c47ff]/10">
              <Link2 className="size-5 text-[#6c47ff]" />
            </div>
            <h3 className="text-lg font-semibold">Instant URL Shortening</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Paste any long URL and get a clean, branded short link in under a
              second. Share it anywhere with confidence.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#6c47ff]/10">
              <BarChart3 className="size-5 text-[#6c47ff]" />
            </div>
            <h3 className="text-lg font-semibold">Click Analytics</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Track how many times each link has been clicked. Understand your
              audience and measure the impact of every share.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#6c47ff]/10">
              <Shield className="size-5 text-[#6c47ff]" />
            </div>
            <h3 className="text-lg font-semibold">Secure &amp; Reliable</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your links are protected and always available. Backed by a
              rock-solid infrastructure so your audience never hits a dead end.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 gap-6 bg-muted/40">
        <h2 className="text-3xl font-bold tracking-tight">
          Ready to shorten your first link?
        </h2>
        <p className="text-muted-foreground text-lg max-w-md">
          Join thousands of users who trust LinkShort to power their links every
          day. It&apos;s free to get started.
        </p>
        <SignUpButton mode="modal">
          <Button
            size="lg"
            className="rounded-full px-8 bg-[#6c47ff] text-white hover:bg-[#5a3dd4]"
          >
            Create Your Free Account
          </Button>
        </SignUpButton>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-center px-6 py-6 border-t border-border text-sm text-muted-foreground">
        © {new Date().getFullYear()} LinkShort. All rights reserved.
      </footer>
    </div>
  );
}
