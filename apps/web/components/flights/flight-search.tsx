"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Plane,
  Users,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { trackLead } from "@/components/whatsapp-button";
import { L } from "@/lib/use-lang";
import { airportByCode, airportLabel, searchAirports, type Airport } from "@/lib/airports";
import { hasWhatsapp, siteConfig } from "@/lib/site-config";
import { waLink } from "@/lib/whatsapp";
import { useIsMobile, useModal } from "@/lib/use-modal";
import {
  readRecentAirports,
  saveRecent,
  saveRecentAirport,
  type RecentSearch,
} from "@/lib/mobile-ui";

const POPULAR = [
  "AUH",
  "DXB",
  "COK",
  "TRV",
  "CCJ",
  "BOM",
  "DEL",
  "KHI",
  "LHR",
  "IST",
  "TBS",
  "CAI",
  "MNL",
  "DAC",
];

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
  "border-neutral-200 bg-white text-ink placeholder:text-ink/55 focus:border-burgundy focus:ring-burgundy/25 h-12 w-full rounded-xl border px-3 text-base outline-none focus:ring-2";
const labelCls = "text-ink/80 mb-1 block text-sm font-semibold md:text-xs";

const today = () => new Date().toISOString().slice(0, 10);
const fmt = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    : "";

/** Full-screen searchable airport list for phones: recent + popular first, big tap rows. */
function AirportPicker({
  label,
  onPick,
  onClose,
}: {
  label: string;
  onPick: (a: Airport) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [recent, setRecent] = useState<Airport[]>([]);
  useModal(true, onClose, ref);
  useEffect(() => {
    setRecent(
      readRecentAirports()
        .map((c) => airportByCode(c))
        .filter((a): a is Airport => Boolean(a)),
    );
  }, []);
  const popular = POPULAR.map((c) => airportByCode(c)).filter((a): a is Airport => Boolean(a));
  const results = q.trim() ? searchAirports(q, 30) : [];
  const Row = ({ a }: { a: Airport }) => (
    <li>
      <button
        type="button"
        onClick={() => onPick(a)}
        className="flex min-h-14 w-full items-center justify-between gap-3 border-b border-neutral-200 px-4 py-2 text-start active:bg-neutral-100"
      >
        <span className="min-w-0">
          <span className="block text-base font-semibold">{a.city}</span>
          <span className="text-ink/70 block truncate text-sm">
            {a.name}, {a.country}
          </span>
        </span>
        <span className="text-burgundy text-base font-semibold">{a.code}</span>
      </button>
    </li>
  );
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="text-ink fixed inset-0 z-[80] flex flex-col bg-white"
    >
      <div className="flex items-center gap-2 border-b border-[#e9dfcf] px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
        <ArrowLeft
          className="text-burgundy ms-1 size-5 shrink-0 rtl:rotate-180"
          aria-hidden="true"
        />
        <input
          type="search"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          enterKeyHint="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={label}
          placeholder="City or airport"
          className="h-12 min-w-0 flex-1 text-base outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          className="text-burgundy h-12 px-3 text-base font-semibold"
        >
          Cancel
        </button>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
        {q.trim() ? (
          results.length ? (
            <ul>
              {results.map((a) => (
                <Row key={a.code} a={a} />
              ))}
            </ul>
          ) : (
            <p className="text-ink/70 p-6 text-center text-base">No airports found.</p>
          )
        ) : (
          <>
            {recent.length > 0 && (
              <>
                <h3 className="text-ink/70 flex items-center gap-2 px-4 pt-4 pb-1 text-xs font-semibold tracking-wide uppercase">
                  <Clock className="size-3.5" aria-hidden="true" /> Recent
                </h3>
                <ul>
                  {recent.map((a) => (
                    <Row key={a.code} a={a} />
                  ))}
                </ul>
              </>
            )}
            <h3 className="text-ink/70 px-4 pt-4 pb-1 text-xs font-semibold tracking-wide uppercase">
              Popular
            </h3>
            <ul>
              {popular.map((a) => (
                <Row key={a.code} a={a} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/** Airport autocomplete (ARIA combobox on desktop, full-screen picker on phones). Value is an airport code or "". */
export function AirportInput({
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
  const [picker, setPicker] = useState(false);
  const mobile = useIsMobile();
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
    saveRecentAirport(a.code);
  };

  if (mobile) {
    return (
      <div>
        <span id={`${id}-l`} className={labelCls}>
          {label}
        </span>
        <button
          type="button"
          aria-labelledby={`${id}-l ${id}-b`}
          aria-haspopup="dialog"
          onClick={() => setPicker(true)}
          className={`${field} flex items-center text-start`}
        >
          <span id={`${id}-b`} className={text ? "truncate" : "text-ink/55 truncate"}>
            {text || placeholder}
          </span>
        </button>
        {picker && (
          <AirportPicker
            label={label}
            onClose={() => setPicker(false)}
            onPick={(a) => {
              pick(a);
              setPicker(false);
            }}
          />
        )}
      </div>
    );
  }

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
          className="text-ink absolute z-30 mt-1 max-h-64 w-full min-w-64 overflow-auto rounded-xl border border-neutral-200 bg-white p-1 text-sm shadow-xl"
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

export function Stepper({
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
          className="border-burgundy text-burgundy flex size-11 items-center justify-center rounded-full border disabled:opacity-30 md:size-9"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <span className="w-6 text-center text-base font-semibold" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="border-burgundy text-burgundy flex size-11 items-center justify-center rounded-full border disabled:opacity-30 md:size-9"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function FlightSearch({
  note = siteConfig.flightNote,
  id = "flight-search",
  defaultTo = "",
}: {
  note?: string;
  id?: string;
  defaultTo?: string;
}) {
  const [tab, setTab] = useState<Tab>("flights");
  const [trip, setTrip] = useState<Trip>("return");
  const [legs, setLegs] = useState<Leg[]>([
    { from: "AUH", to: defaultTo, date: "" },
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
  const paxSheet = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  useModal(paxOpen && mobile, () => setPaxOpen(false), paxSheet);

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
    // Tapping a "recent search" chip refills the form.
    const onRefill = (e: Event) => {
      const r = (e as CustomEvent<RecentSearch>).detail;
      if (!r) return;
      setTab("flights");
      setState("idle");
      setTrip(r.trip === "multi" ? "return" : r.trip);
      setLegs((l) => [
        { from: r.from, to: r.to, date: r.date >= today() ? r.date : "" },
        ...l.slice(1),
      ]);
      setRet(r.ret && r.ret >= today() ? r.ret : "");
    };
    window.addEventListener("aerovy:refill", onRefill);
    return () => {
      window.removeEventListener("aerovy:prefill", onPrefill);
      window.removeEventListener("aerovy:refill", onRefill);
    };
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

  // Keeps the mobile "Where to?" pill in sync.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("aerovy:search-summary", {
        detail: { from: legs[0]!.from, to: legs[0]!.to, date: legs[0]!.date, pax },
      }),
    );
  }, [legs, pax]);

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
      saveRecent({
        from: legs[0]!.from,
        to: legs[0]!.to,
        date: legs[0]!.date,
        ret,
        trip,
        label: `${legs[0]!.from} → ${legs[0]!.to} · ${fmt(legs[0]!.date)}`,
      });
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
    <div
      id={id}
      className="fs-card text-ink scroll-mt-24 rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
    >
      <div role="tablist" aria-label="Search type" className="mb-5 flex gap-1 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            id={`${id}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-panel`}
            onClick={() => setTab(t.key)}
            className={`btn-lux min-h-12 flex-1 rounded-full px-2 text-xs font-semibold transition-colors md:min-h-11 md:flex-none md:px-5 ${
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
            <a
              href={`tel:${siteConfig.phone}`}
              className="text-burgundy border-burgundy mt-3 inline-flex h-12 items-center gap-2 rounded-full border px-6 text-xs font-semibold active:scale-95"
            >
              <Phone className="size-4" aria-hidden="true" />
              <L en="Call us" ar="اتصل بنا" />
            </a>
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
            <fieldset className="flex flex-wrap gap-x-5 gap-y-1">
              <legend className="sr-only">Trip type</legend>
              {trips.map((t) => (
                <label
                  key={t.key}
                  className="flex min-h-11 cursor-pointer items-center gap-2 text-base"
                >
                  <input
                    type="radio"
                    name="trip"
                    checked={trip === t.key}
                    onChange={() => setTrip(t.key)}
                    className="accent-burgundy size-5 md:size-4"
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
                    className="fixed inset-0 z-[79] bg-black/40 md:hidden"
                    onClick={() => setPaxOpen(false)}
                  />
                )}
                {paxOpen && (
                  <div
                    ref={paxSheet}
                    role="dialog"
                    aria-label="Passengers"
                    className="sheet-in fixed inset-x-0 bottom-0 z-[80] rounded-t-2xl border border-neutral-200 bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl md:absolute md:inset-x-auto md:bottom-auto md:z-30 md:mt-1 md:w-72 md:animate-none md:rounded-xl md:p-4 md:pb-4"
                  >
                    <h3 className="text-burgundy mb-1 text-lg font-semibold md:hidden">
                      Passengers
                    </h3>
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
                      className="bg-burgundy hover:bg-burgundy-dark mt-2 h-12 w-full rounded-full text-sm font-semibold text-white md:h-10 md:text-xs"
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

            <div className="sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t border-[#e9dfcf] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:px-6 md:static md:mx-0 md:flex-row md:items-center md:justify-between md:border-0 md:p-0">
              <label className="text-ink/80 flex min-h-11 items-start gap-2 text-sm md:max-w-md md:text-xs">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="accent-burgundy mt-0.5 size-5 md:size-4"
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
                className="btn-lux bg-burgundy hover:bg-burgundy-dark focus-visible:ring-burgundy/40 h-14 w-full rounded-full px-8 text-sm font-semibold text-white focus-visible:ring-4 disabled:opacity-60 md:h-12 md:w-auto md:text-xs"
              >
                {state === "sending" ? "Sending..." : "Get best fares"}
              </button>
            </div>
            {error && (
              <p role="alert" className="text-sm font-medium text-[#a12a1f]">
                {error}
              </p>
            )}
            <p className="text-ink/75 text-sm md:text-xs">{note}</p>
          </form>
        )}
      </div>
    </div>
  );
}
