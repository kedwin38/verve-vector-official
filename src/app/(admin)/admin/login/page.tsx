"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui";
import { Input } from "@/components/ui";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import { XCircle, Loader2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";
  const error = searchParams.get("error");

  const [isLoading, setIsLoading] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(error);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        setFormError("Invalid email or password");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label="VerveVector Technologies Home">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-navy">VERVE</span>
              <span className="text-2xl font-black text-orange">VECTOR</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-charcoal">Admin Sign In</h1>
          <p className="text-text-secondary mt-2">Enter your credentials to access the dashboard</p>
        </div>

        <div className="rounded-card border border-border bg-white p-6 lg:p-8">
          {formError && (
            <Alert className="border-error bg-error/10 mb-6" variant="error">
              <XCircle className="w-5 h-5 text-error" aria-hidden="true" />
              <AlertDescription className="text-error">{formError}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <Input
              label="Email Address"
              type="email"
              placeholder="admin@vervevector.digital"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              leftIcon={<Lock className="w-5 h-5" />}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              leftIcon={<Lock className="w-5 h-5" />}
            />

            <Button
              type="submit"
              variant="accent"
              size="lg"
              className="w-full"
              isLoading={isLoading}
              leftIcon={isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 p-4 rounded-lg bg-light-bg text-sm text-text-secondary">
            <p className="font-medium text-charcoal mb-2">Demo Credentials</p>
            <p>Email: admin@vervevector.digital</p>
            <p>Password: admin123</p>
          </div>
        </div>

        <p className="text-center text-sm text-text-secondary mt-6">
          <a href="/" className="text-orange hover:underline">← Back to Website</a>
        </p>
      </div>
    </div>
  );
}