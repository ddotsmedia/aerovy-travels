"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Card, CardContent } from "@aerovy/ui";
import { AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }

      if (res.status === 429) {
        const minutes = Math.ceil(Number(res.headers.get("Retry-After") ?? 900) / 60);
        setError(`Too many sign-in attempts. Try again in about ${minutes} minutes.`);
      } else if (res.status === 500) {
        setError("Admin sign-in is not configured. Contact the site owner.");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-dark flex min-h-screen items-center justify-center p-4">
      <Card className="admin-card w-full max-w-md">
        <CardContent className="p-8">
          <div className="mb-8 text-center">
            <Image
              src="/brand/aerovy-logo-white.svg"
              alt="Aerovy Travels"
              width={112}
              height={80}
              priority
              className="mx-auto h-20 w-auto"
            />
            <p className="mt-2 text-sm text-white/60">Admin Panel</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div
                role="alert"
                style={{ backgroundColor: "rgba(239, 68, 68, 0.15)", color: "#f87171" }}
                className="flex items-center gap-3 rounded-md px-4 py-3 text-sm"
              >
                <AlertCircle className="size-4" aria-hidden="true" />
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="admin-text-secondary mb-2 block text-sm font-medium"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="admin-input min-h-11 w-full rounded-md px-4 py-2 text-base md:min-h-0 md:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="admin-text-secondary mb-2 block text-sm font-medium"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="admin-input min-h-11 w-full rounded-md px-4 py-2 text-base md:min-h-0 md:text-sm"
              />
            </div>

            <Button type="submit" className="admin-button min-h-11 w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
