import "server-only";
import { z } from "zod";

// Accepts UAE (05x / +9715x) and international numbers; returns +E.164-ish digits.
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/[^\d+]/g, "");
  if (d.startsWith("00")) d = `+${d.slice(2)}`;
  if (/^05\d{8}$/.test(d)) d = `+971${d.slice(1)}`;
  else if (/^5\d{8}$/.test(d)) d = `+971${d}`;
  else if (/^971\d{9}$/.test(d)) d = `+${d}`;
  return /^\+?\d{8,15}$/.test(d) ? (d.startsWith("+") ? d : `+${d}`) : null;
}

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .transform((v, ctx) => {
      const n = normalizePhone(v);
      if (!n) ctx.addIssue({ code: "custom", message: "Enter a valid phone number" });
      return n ?? v;
    }),
  email: z
    .union([z.literal(""), z.string().trim().email().max(120)])
    .optional()
    .default(""),
  destination: z.string().trim().max(120).optional().default(""),
  dates: z.string().trim().max(60).optional().default(""),
  travellers: z.string().trim().max(10).optional().default(""),
  message: z.string().trim().max(1000).optional().default(""),
  consent: z.boolean().optional().default(false),
  source: z.string().trim().max(60).default("website"),
  website: z.string().max(0).optional().default(""), // honeypot
});
export type InquiryInput = z.infer<typeof inquirySchema>;
