import Link from "next/link";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

export const metadata = { title: "Payment status | Aerovy Travels", robots: { index: false } };

export default async function PaymentResult({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; ref?: string }>;
}) {
  const { status, ref } = await searchParams;
  const ok = status === "paid";
  const pending = status === "pending";
  const Icon = ok ? CheckCircle2 : pending ? Clock : XCircle;
  return (
    <section className="mx-auto max-w-lg px-4 py-20 text-center">
      <Icon
        className={`mx-auto size-14 ${ok ? "text-[#3f9b5d]" : pending ? "text-gold" : "text-danger"}`}
        aria-hidden="true"
      />
      <h1 className="text-burgundy mt-4 text-3xl font-semibold">
        {ok ? "Payment received" : pending ? "Payment pending" : "Payment not completed"}
      </h1>
      <p className="text-ink/70 mt-2">
        {ok
          ? `Thank you. A confirmation email is on its way. Reference ${ref ?? ""}.`
          : pending
            ? "We are still waiting for confirmation from the bank. We will email you once it arrives."
            : "Your card was not charged. You can try again or contact us on WhatsApp."}
      </p>
      <Link
        href="/holidays"
        className="btn-lux bg-burgundy hover:bg-burgundy-dark mt-6 inline-flex h-12 items-center rounded-full px-8 text-xs font-semibold text-white"
      >
        Back to holidays
      </Link>
    </section>
  );
}
