"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  CheckCircle2,
  MessageCircle,
  Plus,
  Users,
  X,
} from "lucide-react";
import { AirportInput, Stepper } from "@/components/flights/flight-search";
import { trackLead } from "@/components/whatsapp-button";
import { L } from "@/lib/use-lang";
import { airportByCode } from "@/lib/airports";
import { hasWhatsapp, siteConfig } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { useIsMobile, useModal } from "@/lib/use-modal";

type Trip = "return" | "oneway" | "multi";
type Cabin = "Economy" | "Premium Economy" | "Business" | "First Class";
type Leg = { from: string; to: string; date: string };

const TRIPS: { key: Trip; en: string; ar: string; label: string }[] = [
  { key: "oneway", en: "One Way", ar: "ذهاب فقط", label: "One Way" },
  { key: "return", en: "Round Trip", ar: "ذهاب وعودة", label: "Round Trip" },
  { key: "multi", en: "Multi-City", ar: "وجهات متعددة", label: "Multi-City" },
];
const CABINS: Cabin[] = ["Economy", "Premium Economy", "Business", "First Class"];
const MAX_LEGS = 5;
const MAX_PAX = 9;
const STORE = "aerovy:home-search";

const today = () => new Date().toISOString().slice(0, 10);
const blankLeg = (from = ""): Leg => ({ from, to: "", date: "" });
const fmt = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    : "";
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const fieldCls =
  "border-neutral-200 bg-white text-ink focus:border-gold-accent focus:ring-gold-accent/30 h-12 w-full rounded-xl border px-3 text-base outline-none focus:ring-4";
const labelCls = "text-ink/75 mb-1 block text-xs font-semibold tracking-wide";
const errCls = "mt-1 block text-xs font-medium text-[#a12a1f]";

type Saved = {
  trip: Trip;
  legs: Leg[];
  ret: string;
  adults: number;
  children: number;
  infants: number;
  cabin: Cabin;
};

/** Flight search panel for the homepage hero. Step 1 = search, step 2 = contact, step 3 = done. */
export function HomeFlightPanel() {
  const id = useId();
  const [trip, setTrip] = useState<Trip>("return");
  const [legs, setLegs] = useState<Leg[]>([blankLeg("AUH"), blankLeg()]);
  const [ret, setRet] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabin, setCabin] = useState<Cabin>("Economy");
  const [paxOpen, setPaxOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const paxRef = useRef<HTMLDivElement>(null);
  const paxSheet = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  useModal(paxOpen && mobile, () => setPaxOpen(false), paxSheet);

  // Restore the last search (try/catch: storage can be blocked) and honour ?to= / route-card prefill.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) {
        const s = JSON.parse(raw) as Saved;
        const t = today();
        if (s && Array.isArray(s.legs) && s.legs.length) {
          setTrip(s.trip);
          setLegs(
            s.legs
              .slice(0, MAX_LEGS)
              .map((l) => ({ from: l.from, to: l.to, date: l.date >= t ? l.date : "" })),
          );
          setRet(s.ret && s.ret >= t ? s.ret : "");
          setAdults(Math.min(Math.max(s.adults || 1, 1), MAX_PAX));
          setChildren(s.children || 0);
          setInfants(s.infants || 0);
          setCabin(CABINS.includes(s.cabin) ? s.cabin : "Economy");
        }
      }
    } catch {
      /* ignore */
    }
    const apply = (code: string) => {
      if (!airportByCode(code)) return;
      setStep(1);
      setLegs((l) => [{ ...l[0]!, to: code.toUpperCase() }, ...l.slice(1)]);
    };
    const q = new URLSearchParams(window.location.search).get("to");
    if (q) apply(q);
    const onPrefill = (e: Event) => apply(String((e as CustomEvent<{ to: string }>).detail?.to));
    window.addEventListener("aerovy:prefill", onPrefill);
    return () => window.removeEventListener("aerovy:prefill", onPrefill);
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!paxRef.current?.contains(e.target as Node)) setPaxOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const clearErr = (...keys: string[]) =>
    setErrors((e) => {
      const n = { ...e };
      keys.forEach((k) => delete n[k]);
      return n;
    });
  const setLeg = (i: number, patch: Partial<Leg>) => {
    clearErr(`from${i}`, `to${i}`, `date${i}`);
    setLegs((ls) => ls.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  };
  const swap = (i: number) => setLeg(i, { from: legs[i]!.to, to: legs[i]!.from });
  const used = trip === "multi" ? legs : [legs[0]!];
  const pax = adults + children + infants;
  const paxText = [
    plural(adults, "Adult"),
    children ? plural(children, "Child", "Children") : "",
    infants ? plural(infants, "Infant") : "",
  ]
    .filter(Boolean)
    .join(", ");
  const tripLabel = TRIPS.find((t) => t.key === trip)!.label;
  const route =
    trip === "multi"
      ? used.map((l) => `${l.from} → ${l.to}`).join(" / ")
      : `${legs[0]!.from} → ${legs[0]!.to}`;
  const dates =
    trip === "multi"
      ? used.map((l) => fmt(l.date)).join(" / ")
      : trip === "return" && ret
        ? `${fmt(legs[0]!.date)}–${fmt(ret)}`
        : fmt(legs[0]!.date);
  const summary = `${route} · ${tripLabel} · ${dates} · ${paxText} · ${cabin}`;

  function validate() {
    const e: Record<string, string> = {};
    used.forEach((l, i) => {
      if (!airportByCode(l.from)) e[`from${i}`] = "Choose an airport from the list";
      if (!airportByCode(l.to)) e[`to${i}`] = "Choose an airport from the list";
      else if (l.from === l.to) e[`to${i}`] = "Must differ from departure";
      if (!l.date) e[`date${i}`] = "Choose a date";
      else if (l.date < today()) e[`date${i}`] = "Date is in the past";
      else if (i > 0 && l.date < used[i - 1]!.date) e[`date${i}`] = "After the previous flight";
    });
    if (trip === "return") {
      if (!ret) e.ret = "Choose a return date";
      else if (ret < legs[0]!.date) e.ret = "On or after departure";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const saved = () => {
    try {
      const s: Saved = { trip, legs, ret, adults, children, infants, cabin };
      localStorage.setItem(STORE, JSON.stringify(s));
    } catch {
      /* ignore */
    }
  };

  function onSearch(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    saved();
    setFormError("");
    setStep(2);
  }

  function whatsappDirect() {
    if (!validate()) return;
    saved();
    trackLead("home_search_whatsapp_direct", "/");
    window.open(
      waLink(`Hi Aerovy, I'd like fares for: ${summary}`),
      "_blank",
      "noopener,noreferrer",
    );
  }

  async function onSend(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!consent) {
      setFormError("Please tick the consent box so we can contact you.");
      return;
    }
    setSending(true);
    const details = [
      `Flight search: ${route}`,
      `Trip: ${tripLabel}`,
      trip === "multi"
        ? `Legs: ${used.map((l) => `${l.from}-${l.to} ${l.date}`).join("; ")}`
        : `Depart: ${legs[0]!.date}${trip === "return" ? `, Return: ${ret}` : ""}`,
      `Adults: ${adults}, Children: ${children}, Infants: ${infants}`,
      `Class: ${cabin}`,
    ].join("\n");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: "",
          destination: route,
          dates,
          travellers: String(pax),
          message: details,
          consent,
          website: "",
          source: "home-flight-search",
        }),
      });
      const j = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !j.ok) {
        setFormError(j.error ?? "Something went wrong. Please try again.");
        setSending(false);
        return;
      }
      setSending(false);
      setStep(3);
    } catch {
      setFormError("Network error. Please try again or use WhatsApp.");
      setSending(false);
    }
  }

  const waMsg = `Hi Aerovy, I'm ${name}. I just sent a flight search: ${summary}.`;

  const swapBtn = (i: number) => (
    <button
      type="button"
      onClick={() => swap(i)}
      aria-label="Swap departure and arrival"
      className="border-gold-accent text-gold-deep hover:bg-gold-soft absolute end-10 top-[calc(50%+0.5rem)] z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-sm md:static md:mb-0.5 md:translate-y-0 md:self-end"
    >
      <ArrowLeftRight className="size-4 rotate-90 md:rotate-0" aria-hidden="true" />
    </button>
  );

  return (
    <div
      id="search"
      className="border-gold-accent text-ink mx-auto w-full scroll-mt-28 rounded-3xl border-t-[3px] bg-white p-4 shadow-[0_30px_70px_-25px_rgba(31,26,23,.35)] sm:p-6"
    >
      {step === 3 ? (
        <div role="status" className="py-4 text-center">
          <CheckCircle2 className="mx-auto size-12 text-[#2f7d49]" aria-hidden="true" />
          <h2 className="text-burgundy mt-3 text-2xl font-semibold">
            <L en="Thank you! We have your flight request." ar="شكراً لك! استلمنا طلب الرحلة." />
          </h2>
          <p className="text-ink/75 mt-1 text-sm">{summary}</p>
          <p className="text-ink/75 mt-1 text-sm">
            <L
              en="Our agents reply with the best fares within 30 minutes."
              ar="يرد وكلاؤنا بأفضل الأسعار خلال 30 دقيقة."
            />
          </p>
          {hasWhatsapp && (
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackLead("home_search_thankyou_whatsapp", "/")}
              className="btn-lux mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#1a7a43] px-6 text-xs font-semibold text-white"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <L en="Continue on WhatsApp" ar="تابع عبر واتساب" />
            </a>
          )}
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-gold-deep mt-4 block min-h-11 w-full text-sm font-semibold underline"
          >
            <L en="Search another trip" ar="ابحث عن رحلة أخرى" />
          </button>
        </div>
      ) : step === 2 ? (
        <form onSubmit={onSend} className="mx-auto grid max-w-xl gap-4">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-gold-deep flex min-h-11 items-center gap-1 text-sm font-semibold"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            <L en="Edit search" ar="تعديل البحث" />
          </button>
          <div className="bg-gold-soft rounded-2xl p-4 text-center">
            <h2 className="text-burgundy text-xl font-semibold">
              <L en="Where should we send your best fares?" ar="أين نرسل لك أفضل الأسعار؟" />
            </h2>
            <p className="text-ink/80 mt-1 text-sm font-medium">{summary}</p>
          </div>
          <div>
            <label htmlFor={`${id}-name`} className={labelCls}>
              Your name
            </label>
            <input
              id={`${id}-name`}
              required
              minLength={2}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelCls}>
              Phone / WhatsApp
            </label>
            <input
              id={`${id}-phone`}
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05x xxx xxxx"
              className={fieldCls}
            />
          </div>
          <label className="text-ink/80 flex min-h-11 items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="accent-burgundy mt-0.5 size-5"
            />
            <span>
              <L
                en="I agree to be contacted by Aerovy Travels about this enquiry."
                ar="أوافق على تواصل أيروفي معي بخصوص هذا الطلب."
              />
            </span>
          </label>
          {formError && (
            <p role="alert" className="text-sm font-medium text-[#a12a1f]">
              {formError}
            </p>
          )}
          <button
            type="submit"
            disabled={sending}
            className="btn-lux bg-burgundy hover:bg-burgundy-dark h-14 w-full rounded-full text-sm font-semibold text-white disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send my fare request"}
          </button>
          <p className="text-ink/70 text-center text-xs">{siteConfig.flightNote}</p>
        </form>
      ) : (
        <form onSubmit={onSearch} noValidate className="grid gap-4">
          <div
            role="radiogroup"
            aria-label="Trip type"
            className="bg-burgundy-100 inline-flex w-full rounded-full p-1 sm:w-auto sm:self-start"
          >
            {TRIPS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="radio"
                aria-checked={trip === t.key}
                onClick={() => {
                  setTrip(t.key);
                  setErrors({});
                }}
                className={`min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition-colors sm:flex-none sm:px-6 ${
                  trip === t.key
                    ? "bg-gold-accent text-burgundy-dark shadow-sm"
                    : "text-ink/75 hover:text-burgundy"
                }`}
              >
                <L en={t.en} ar={t.ar} />
              </button>
            ))}
          </div>

          {used.map((l, i) => {
            const withRet = trip === "return";
            return (
              <div key={i}>
                <div
                  className={`relative grid gap-3 ${
                    trip === "multi"
                      ? "md:grid-cols-[1fr_auto_1fr_11rem_auto]"
                      : withRet
                        ? "grid-cols-2 md:grid-cols-[1fr_auto_1fr_10rem_10rem]"
                        : "grid-cols-2 md:grid-cols-[1fr_auto_1fr_11rem]"
                  }`}
                >
                  <div className="relative col-span-2 grid gap-3 md:contents">
                    <div>
                      <AirportInput
                        label={trip === "multi" ? `From (flight ${i + 1})` : "From"}
                        value={l.from}
                        onChange={(c) => setLeg(i, { from: c })}
                        placeholder="City or airport"
                      />
                      {errors[`from${i}`] && <span className={errCls}>{errors[`from${i}`]}</span>}
                    </div>
                    {swapBtn(i)}
                    <div>
                      <AirportInput
                        label={trip === "multi" ? `To (flight ${i + 1})` : "To"}
                        value={l.to}
                        onChange={(c) => setLeg(i, { to: c })}
                        placeholder="City or airport"
                      />
                      {errors[`to${i}`] && <span className={errCls}>{errors[`to${i}`]}</span>}
                    </div>
                  </div>
                  <div className={!withRet && trip !== "multi" ? "col-span-2 md:col-span-1" : ""}>
                    <label htmlFor={`${id}-d${i}`} className={labelCls}>
                      Departure
                    </label>
                    <input
                      id={`${id}-d${i}`}
                      type="date"
                      min={i > 0 ? used[i - 1]!.date || today() : today()}
                      value={l.date}
                      onChange={(e) => setLeg(i, { date: e.target.value })}
                      className={fieldCls}
                    />
                    {errors[`date${i}`] && <span className={errCls}>{errors[`date${i}`]}</span>}
                  </div>
                  {withRet && (
                    <div>
                      <label htmlFor={`${id}-r`} className={labelCls}>
                        Return
                      </label>
                      <input
                        id={`${id}-r`}
                        type="date"
                        min={legs[0]!.date || today()}
                        value={ret}
                        onChange={(e) => {
                          clearErr("ret");
                          setRet(e.target.value);
                        }}
                        className={fieldCls}
                      />
                      {errors.ret && <span className={errCls}>{errors.ret}</span>}
                    </div>
                  )}
                  {trip === "multi" && (
                    <div className="flex items-end">
                      {legs.length > 2 && i >= 2 ? (
                        <button
                          type="button"
                          onClick={() => setLegs((ls) => ls.filter((_, idx) => idx !== i))}
                          aria-label={`Remove flight ${i + 1}`}
                          className="text-ink/70 flex size-12 items-center justify-center rounded-xl border border-neutral-200 hover:bg-neutral-100"
                        >
                          <X className="size-4" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="hidden size-12 md:block" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {trip === "multi" && legs.length < MAX_LEGS && (
            <button
              type="button"
              onClick={() => setLegs((ls) => [...ls, blankLeg(ls[ls.length - 1]?.to ?? "")])}
              className="text-gold-deep flex min-h-11 items-center gap-1 self-start text-sm font-semibold"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add flight
            </button>
          )}

          <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div ref={paxRef} className="relative">
              <span className={labelCls}>Passengers</span>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={paxOpen}
                onClick={() => setPaxOpen((o) => !o)}
                className={`${fieldCls} flex items-center justify-between gap-2 text-start`}
              >
                <span className="truncate text-sm md:text-base">{paxText}</span>
                <Users className="text-gold-deep size-4 shrink-0" aria-hidden="true" />
              </button>
              {paxOpen && (
                <div
                  className="fixed inset-0 z-[79] bg-black/40 md:hidden"
                  onClick={() => setPaxOpen(false)}
                />
              )}
              {paxOpen && (
                <div
                  ref={paxSheet}
                  role="dialog"
                  aria-label="Passengers"
                  className="sheet-in fixed inset-x-0 bottom-0 z-[80] rounded-t-3xl border border-neutral-200 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl md:absolute md:inset-x-auto md:bottom-auto md:z-30 md:mt-1 md:w-80 md:animate-none md:rounded-2xl md:p-4 md:pb-4"
                >
                  <h3 className="text-burgundy mb-1 text-lg font-semibold md:hidden">Passengers</h3>
                  <Stepper
                    label="Adults"
                    hint="12+ years"
                    value={adults}
                    min={1}
                    max={MAX_PAX - children - infants}
                    onChange={(n) => {
                      setAdults(n);
                      setInfants((i) => Math.min(i, n));
                    }}
                  />
                  <Stepper
                    label="Children"
                    hint="2–11 years"
                    value={children}
                    min={0}
                    max={MAX_PAX - adults - infants}
                    onChange={setChildren}
                  />
                  <Stepper
                    label="Infants"
                    hint="Under 2 (max one per adult)"
                    value={infants}
                    min={0}
                    max={Math.min(adults, MAX_PAX - adults - children)}
                    onChange={setInfants}
                  />
                  <p className="text-ink/60 text-xs">Up to {MAX_PAX} travellers per search.</p>
                  <button
                    type="button"
                    onClick={() => setPaxOpen(false)}
                    className="bg-burgundy hover:bg-burgundy-dark mt-2 h-12 w-full rounded-full text-sm font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
            <div>
              <label htmlFor={`${id}-cabin`} className={labelCls}>
                Travel class
              </label>
              <select
                id={`${id}-cabin`}
                value={cabin}
                onChange={(e) => setCabin(e.target.value as Cabin)}
                className={fieldCls}
              >
                {CABINS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="btn-lux bg-burgundy hover:bg-burgundy-dark focus-visible:ring-burgundy/40 col-span-2 h-14 w-full rounded-full px-10 text-sm font-semibold text-white focus-visible:ring-4 md:col-span-1 md:w-auto"
            >
              Search Flights
            </button>
          </div>

          {hasWhatsapp && (
            <p className="text-center text-sm md:text-end">
              <span className="text-ink/70">Prefer WhatsApp? </span>
              <button
                type="button"
                onClick={whatsappDirect}
                className="text-gold-deep min-h-11 font-semibold underline"
              >
                Send this search directly
              </button>
            </p>
          )}
        </form>
      )}
    </div>
  );
}
