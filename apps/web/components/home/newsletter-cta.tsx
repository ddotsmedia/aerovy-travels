import { L } from "@/lib/use-lang";

export function NewsletterCta() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-burgundy text-3xl font-semibold sm:text-4xl">
          <L en="Holiday offers, straight to your inbox" ar="عروض العطلات إلى بريدك" />
        </h2>
        <p className="text-ink/70 mt-3">
          <L
            en="New packages and limited-time deals for UAE travellers. Unsubscribe any time."
            ar="باقات جديدة وعروض محدودة لمسافري الإمارات. يمكنك إلغاء الاشتراك في أي وقت."
          />
        </p>
        <form
          action="/api/newsletter"
          method="post"
          className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
        >
          <label className="flex-1">
            <span className="sr-only">Email address</span>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="focus:border-burgundy text-ink h-12 w-full rounded-full border border-[#e9dfcf] px-5 text-sm outline-none"
            />
          </label>
          <button
            type="submit"
            className="btn-lux bg-champagne text-ink hover:bg-brand-accent h-12 rounded-full px-8 text-xs font-semibold"
          >
            <L en="Subscribe" ar="اشترك" />
          </button>
        </form>
      </div>
    </section>
  );
}
