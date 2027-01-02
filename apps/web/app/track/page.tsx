import type { Metadata } from "next";
import Link from "next/link";
import { SearchCheck } from "lucide-react";
import { Card, CardContent } from "@aerovy/ui";
import { TrackForm } from "@/components/track-form";

export const metadata: Metadata = { title: "Track booking" };

export default function TrackPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-4 py-16 sm:px-6">
      <nav className="text-muted mb-4 text-sm">
        <Link href="/" className="hover:text-gold">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-text">Track booking</span>
      </nav>
      <Card>
        <CardContent className="p-8">
          <div className="bg-brand-primary/10 text-gold flex size-12 items-center justify-center rounded-xl">
            <SearchCheck className="size-6" aria-hidden="true" />
          </div>
          <h1 className="page-band mt-4 rounded-xl px-5 py-3 text-2xl font-bold tracking-tight">
            Find my booking
          </h1>
          <p className="text-muted mt-1 text-sm">
            Enter your booking reference and we will check it with you on WhatsApp.
          </p>
          <TrackForm />
          <p className="text-muted mt-6 text-center text-xs">
            Lost both?{" "}
            <Link
              href="/contact?topic=lost-booking"
              className="text-gold font-medium hover:underline"
            >
              Contact concierge
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
