import "server-only";
import { getAll } from "./store";

export type PublicReview = { author: string; rating: number; text: string; date?: string };
export type ReviewData = {
  source: "google" | "admin";
  reviews: PublicReview[];
  aggregate?: { rating: number; count: number }; // only from real Google data
};

// Google Places (cached 24h). Falls back to reviews added in admin. Never fabricates.
export async function getReviews(): Promise<ReviewData | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (key && id) {
    try {
      const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 86400 },
      });
      if (res.ok) {
        const j = (await res.json()) as {
          rating?: number;
          userRatingCount?: number;
          reviews?: {
            rating: number;
            text?: { text: string };
            authorAttribution?: { displayName: string };
            relativePublishTimeDescription?: string;
          }[];
        };
        const reviews = (j.reviews ?? [])
          .filter((r) => r.text?.text)
          .map((r) => ({
            author: r.authorAttribution?.displayName ?? "Google user",
            rating: r.rating,
            text: r.text!.text,
            date: r.relativePublishTimeDescription,
          }));
        if (reviews.length) {
          return {
            source: "google",
            reviews,
            aggregate:
              j.rating && j.userRatingCount
                ? { rating: j.rating, count: j.userRatingCount }
                : undefined,
          };
        }
      }
    } catch {
      /* fall through to admin reviews */
    }
  }
  const own = await getAll("reviews");
  if (!own.length) return null;
  return {
    source: "admin",
    reviews: own.map((r) => ({ author: r.author, rating: r.rating, text: r.text, date: r.date })),
  };
}
