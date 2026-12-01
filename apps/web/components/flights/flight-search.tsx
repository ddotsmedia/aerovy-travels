"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Minus, Plus, Plane, Users } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { trackLead } from "@/components/whatsapp-button";
import { L } from "@/lib/use-lang";
import { airportByCode, airportLabel, searchAirports, type Airport } from "@/lib/airports";
import { hasWhatsapp, siteConfig } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";

type Tab = "flights" | "hotels" | "visa" | "holidays";
type Trip = "return" | "oneway" | "multi";
type Cabin = "Economy" | "Premium Economy" | "Business" | "First";
type Leg = { from: string; to: string; date: string };

const tabs: { key: Tab; en: string; ar: string }[] = [
  { key: "flights", en: "Flights", ar: "طيران" },
  { key: "hotels", en: "Hotels", ar: "فنادق" },
  { key: "visa", en: "Visa", ar: "تأشيرة" },
  { key: "holidays", en: "Holidays", ar: "عطلات" },
];
const trips: { key: Trip; en: string; ar: string }[] = [
  { key: "return", en: "Return", ar: "ذهاب وعودة" },
  { key: "oneway", en: "One-way", ar: "ذهاب فقط" },
  { key: "multi", en: "Multi-city", ar: "وجهات متعددة" },
];
const cabins: Cabin[] = ["Economy", "Premium Economy", "Business", "First"];

const field =
  "border-[#d9cdbb] bg-white text-ink placeholder:text-ink/55 focus:border-burgundy focus:ring-burgundy/25 h-12 w-full rounded-xl border px-3 text-sm outline-none focus:ring-2";
const labelCls = "text-ink/80 mb-1 block text-xs font-semibold";

const today = () => new Date().toISOString().slice(0, 10);
const fmt = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    : "";

/** Airport autocomplete (ARIA combobox). Value is an airport code or "". */
function AirportInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (code: string) => void;
  placeholder: string;
}) {
  const id = useId();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  // Keep the visible text in sync when the code is set from outside (defaults, route cards).
  useEffect(() => {
    const a = value ? airportByCode(value) : undefined;
    setText(a ? airportLabel(a) : "");
  }, [value]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const results = searchAirports(open ? text.replace(/\(.*\)/, "") : "", 7);
  const pick = (a: Airport) => {
    onChange(a.code);
    setText(airportLabel(a));
    setOpen(false);
  };

  return (
    <div ref={boxRef} className="relative">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <input
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && results[active] ? `${id}-o${active}` : undefined}
        autoComplete="off"
        value={text}
        placeholder={placeholder}
        className={field}
        onFocus={(e) => {
          setOpen(true);
          e.currentTarget.select();
        }}
        onChange={(e) => {
          setText(e.target.value);
          setActive(0);
          setOpen(true);
          if (value) onChange("");
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === "Enter" && open && results[active]) {
            e.preventDefault();
            pick(results[active]!);
          } else if (e.key === "Escape") setOpen(false);
        }}
        onBlur={() => {
          // Accept a typed 3-letter code.
          const a = airportByCode(text.replace(/\(.*\)/, "").trim());
          if (a && a.code !== value) pick(a);
        }}
      />
      {open && results.length > 0 && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="text-ink absolute z-30 mt-1 max-h-64 w-full min-w-64 overflow-auto rounded-xl border border-[#d9cdbb] bg-white p-1 text-sm shadow-xl"
        >
          {results.map((a, i) => (
            <li
              key={a.code}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(a);
              }}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 ${
                i === active ? "bg-burgundy-tint" : ""
              }`}
            >
              <span>
                <span className="font-semibold">{a.city}</span>
                <span className="text-ink/70 block text-xs">
                  {a.name}, {a.country}
                </span>
              </span>
              <span className="text-burgundy font-semibold">{a.code}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Stepper({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-ink/70 text-xs">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="border-burgundy text-burgundy flex size-9 items-center justify-center rounded-full border disabled:opacity-30"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <span className="w-5 text-center text-sm font-semibold" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="border-burgundy text-burgundy flex size-9 items-center justify-center rounded-full border disabled:opacity-30"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function FlightSearch({
  note = siteConfig.flightNote,
  id = "search",
}: {
  note?: string;
  id?: string;
}) {
  const [tab, setTab] = useState<Tab>("flights");
  const [trip, setTrip] = useState<Trip>("return");
  const [legs, setLegs] = useState<Leg[]>([
    { from: "AUH", to: "", date: "" },
    { from: "", to: "", date: "" },
  ]);
  const [ret, setRet] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [cabin, setCabin] = useState<Cabin>("Economy");
  const [paxOpen, setPaxOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const paxRef = useRef<HTMLDivElement>(null);

  // Route cards (and ?to=COK) prefill the destination and scroll here.
  useEffect(() => {
    const apply = (code: string) => {
      if (!airportByCode(code)) return;
      setTab("flights");
      setState("idle");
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

  const setLeg = (i: number, patch: Partial<Leg>) =>
    setLegs((ls) => ls.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  const pax = adults + children + infants;
  const paxText = [
    `${adults} adult${adults > 1 ? "s" : ""}`,
    children ? `${children} child${children > 1 ? "ren" : ""}` : "",
    infants ? `${infants} infant${infants > 1 ? "s" : ""}` : "",
  ]
    .filter(Boolean)
    .join(", ");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const used = trip === "multi" ? legs : [legs[0]!];
    for (const [i, l] of used.entries()) {
      if (!airportByCode(l.from) || !airportByCode(l.to)) {
        setError(
          `Choose ${used.length > 1 ? `leg ${i + 1}'s ` : "your "}departure and arrival airports from the list.`,
        );
        return;
      }
      if (l.from === l.to) {
        setError("Departure and arrival airports must be different.");
        return;
      }
      if (!l.date) {
        setError("Choose a departure date.");
        return;
      }
    }
    if (trip === "return" && ret && ret < legs[0]!.date) {
      setError("Return date must be after the departure date.");
      return;
    }
    const fd = new FormData(e.currentTarget);
    const route =
      trip === "multi"
        ? used.map((l) => `${l.from} → ${l.to}`).join(" / ")
        : `${legs[0]!.from} → ${legs[0]!.to}`;
    const dates =
      trip === "multi"
        ? used.map((l) => fmt(l.date)).join(" / ")
        : trip === "return" && ret
          ? `${fmt(legs[0]!.date)} – ${fmt(ret)}`
          : fmt(legs[0]!.date);
    const tripLabel = trip === "return" ? "return" : trip === "oneway" ? "one-way" : "multi-city";
    const details = [
      `Flight enquiry: ${route}`,
      `Trip: ${tripLabel}`,
      trip === "multi"
        ? `Legs: ${used.map((l) => `${l.from}-${l.to} ${l.date}`).join("; ")}`
        : `Depart: ${legs[0]!.date}${trip === "return" && ret ? `, Return: ${ret}` : ""}`,
      `Passengers: ${paxText}`,
      `Cabin: ${cabin}`,
    ].join("\n");
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          email: "",
          destination: route,
          dates,
          travellers: String(pax),
          message: details,
          consent: fd.get("consent") === "on",
          website: fd.get("website") ?? "",
          source: "hero-flights",
        }),
      });
      const j = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !j.ok) {
        setError(j.error ?? "Something went wrong. Please try again.");
        setState("idle");
        return;
      }
      setSummary(
        `Hi Aerovy, I'm ${String(fd.get("name"))}. ${route}, ${tripLabel}${dates ? ` ${dates}` : ""}, ${paxText}, ${cabin}.`,
      );
      setState("done");
    } catch {
      setError("Network error. Please try again or use WhatsApp.");
      setState("idle");
    }
  }

  return (
    <div id={id} className="text-ink scroll-mt-24 rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
      <div role="tablist" aria-label="Search type" className="mb-5 flex gap-1 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`${id}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-panel`}
            onClick={() => setTab(t.key)}
            className={`btn-lux min-h-11 shrink-0 rounded-full px-4 text-xs font-semibold transition-colors sm:px-5 ${
              tab === t.key
                ? "bg-burgundy text-white"
                : "text-burgundy hover:bg-burgundy-tint bg-transparent"
            }`}
          >
            <L en={t.en} ar={t.ar} />
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`}>
        {tab !== "flights" ? (
          <EnquiryForm
            key={tab}
            layout="bar"
            source={`hero-${tab}`}
            cta="Get my quote"
            email={false}
            destination=""
          />
        ) : state === "done" ? (
          <div role="status" className="p-4 text-center">
            <CheckCircle2 className="mx-auto size-10 text-[#2f7d49]" aria-hidden="true" />
            <h3 className="mt-3 text-xl font-semibold">
              <L en="Thank you! We have your flight request." ar="شكراً لك! استلمنا طلب الرحلة." />
            </h3>
            <p className="text-ink/75 mt-1 text-sm">
              <L
                en="An agent will send you the best fares shortly."
                ar="سيرسل لك أحد وكلائنا أفضل الأسعار قريباً."
              />
            </p>
            {hasWhatsapp && (
              <a
                href={waLink(summary)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackLead("flight_thankyou_whatsapp", "hero-flights")}
                className="btn-lux mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-[#1a7a43] px-6 text-xs font-semibold text-white"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                <L en="Continue on WhatsApp" ar="تابع عبر واتساب" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setState("idle")}
              className="text-burgundy mt-4 block w-full text-sm font-semibold underline"
            >
              <L en="Search another trip" ar="ابحث عن رحلة أخرى" />
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate={false} className="grid gap-4">
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <fieldset className="flex flex-wrap gap-x-5 gap-y-2">
              <legend className="sr-only">Trip type</legend>
              {trips.map((t) => (
                <label
                  key={t.key}
                  className="flex min-h-9 cursor-pointer items-center gap-2 text-sm"
                >
                  <input
                    type="radio"
                    name="trip"
                    checked={trip === t.key}
                    onChange={() => setTrip(t.key)}
                    className="accent-burgundy size-4"
                  />
                  <L en={t.en} ar={t.ar} />
                </label>
              ))}
            </fieldset>

            {(trip === "multi" ? legs : [legs[0]!]).map((l, i) => (
              <div
                key={i}
                className={`grid gap-3 ${trip === "return" ? "md:grid-cols-4" : "md:grid-cols-3"}`}
              >
                <AirportInput
                  label={trip === "multi" ? `From (leg ${i + 1})` : "From"}
                  value={l.from}
                  onChange={(c) => setLeg(i, { from: c })}
                  placeholder="City or airport"
                />
                <AirportInput
                  label={trip === "multi" ? `To (leg ${i + 1})` : "To"}
                  value={l.to}
                  onChange={(c) => setLeg(i, { to: c })}
                  placeholder="City or airport"
                />
                <div>
                  <label htmlFor={`${id}-d${i}`} className={labelCls}>
                    {trip === "multi" ? `Depart (leg ${i + 1})` : "Depart"}
                  </label>
                  <input
                    id={`${id}-d${i}`}
                    type="date"
                    min={today()}
                    value={l.date}
                    onChange={(e) => setLeg(i, { date: e.target.value })}
                    className={field}
                    required
                  />
                </div>
                {trip === "return" && (
                  <div>
                    <label htmlFor={`${id}-r`} className={labelCls}>
                      Return
                    </label>
                    <input
                      id={`${id}-r`}
                      type="date"
                      min={legs[0]!.date || today()}
                      value={ret}
                      onChange={(e) => setRet(e.target.value)}
                      className={field}
                    />
                  </div>
                )}
              </div>
            ))}

            <div className="grid gap-3 md:grid-cols-4">
              <div ref={paxRef} className="relative">
                <span className={labelCls}>Passengers</span>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={paxOpen}
                  onClick={() => setPaxOpen((o) => !o)}
                  className={`${field} flex items-center justify-between text-start`}
                >
                  <span className="truncate">{paxText}</span>
                  <Users className="text-burgundy size-4 shrink-0" aria-hidden="true" />
                </button>
                {paxOpen && (
                  <div
                    role="dialog"
                    aria-label="Passengers"
                    className="absolute z-30 mt-1 w-72 rounded-xl border border-[#d9cdbb] bg-white p-4 shadow-xl"
                  >
                    <Stepper
                      label="Adults"
                      hint="12+ years"
                      value={adults}
                      min={1}
                      max={9}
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
                      max={8}
                      onChange={setChildren}
                    />
                    <Stepper
                      label="Infants"
                      hint="Under 2, on lap"
                      value={infants}
                      min={0}
                      max={adults}
                      onChange={setInfants}
                    />
                    <button
                      type="button"
                      onClick={() => setPaxOpen(false)}
                      className="bg-burgundy hover:bg-burgundy-dark mt-2 h-10 w-full rounded-full text-xs font-semibold text-white"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
              <div>
                <label htmlFor={`${id}-cabin`} className={labelCls}>
                  Cabin
                </label>
                <select
                  id={`${id}-cabin`}
                  value={cabin}
                  onChange={(e) => setCabin(e.target.value as Cabin)}
                  className={field}
                >
                  {cabins.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${id}-name`} className={labelCls}>
                  Your name
                </label>
                <input
                  id={`${id}-name`}
                  name="name"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Full name"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className={labelCls}>
                  Phone / WhatsApp
                </label>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="05x xxx xxxx"
                  className={field}
                />
              </div>
            </div>

            {trip === "multi" && (
              <p className="text-ink/70 text-xs">
                <Plane className="mr-1 inline size-3.5" aria-hidden="true" />
                Need more than two legs? Add them in the WhatsApp chat afterwards.
              </p>
            )}

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <label className="text-ink/80 flex items-start gap-2 text-xs md:max-w-md">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="accent-burgundy mt-0.5 size-4"
                />
                <span>
                  <L
                    en="I agree to be contacted by Aerovy Travels about this enquiry."
                    ar="أوافق على تواصل أيروفي معي بخصوص هذا الطلب."
                  />
                </span>
              </label>
              <button
                type="submit"
                disabled={state === "sending"}
                className="btn-lux bg-burgundy hover:bg-burgundy-dark focus-visible:ring-burgundy/40 h-12 rounded-full px-8 text-xs font-semibold text-white focus-visible:ring-4 disabled:opacity-60"
              >
                {state === "sending" ? "Sending..." : "Get best fares"}
              </button>
            </div>
            {error && (
              <p role="alert" className="text-sm font-medium text-[#a12a1f]">
                {error}
              </p>
            )}
            <p className="text-ink/75 text-xs">{note}</p>
          </form>
        )}
      </div>
    </div>
  );
}
