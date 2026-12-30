"use client";

import { useEffect, useRef, useState } from "react";
import { type AdSource, readAdSource } from "@/lib/ad-source";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { PenTick } from "./pen";

type State = "idle" | "sending" | "sent" | "failed";

const missed = ["None", "1 to 5", "6 to 20", "More than 20"];
const empty = { name: "", business: "", phone: "", missed: "", hl_ref: "" };

/** The short form on pages that ads point to. `service` must match a service's formLabel. */
export function AdForm({ service, page }: { service: string; page: string }) {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState<State>("idle");
  const source = useRef<AdSource>({});
  const resultRef = useRef<HTMLDivElement>(null);

  // Read on arrival, before anything can change the address.
  useEffect(() => {
    source.current = readAdSource(window.location.search);
  }, []);

  useEffect(() => {
    if (state === "sent" || state === "failed") resultRef.current?.focus();
  }, [state]);

  const set = (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const message = `Calls missed in a normal week: ${form.missed}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    let ok = false;
    try {
      const { name, business, phone, hl_ref } = form;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, business, phone, hl_ref, message, service, page, source: source.current }),
      });
      ok = res.ok;
    } catch {
      ok = false;
    }
    // Counted only once the server says it was sent. No personal details go to Analytics.
    if (ok) window.gtag?.("event", "generate_lead", { form: page });
    setState(ok ? "sent" : "failed");
  }

  if (state === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} className="outline-none" role="status">
        <PenTick draw className="h-16 w-20" />
        <p className="title-3 mt-5">Got it, {form.name.trim().split(/\s+/)[0]}.</p>
        <p className="lede mt-3 max-w-md">A person will read this and call you on {form.phone}.</p>
      </div>
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${form.name}`)}&body=${encodeURIComponent(
    [message, "", form.name, form.business, form.phone].join("\n"),
  )}`;

  return (
    <form onSubmit={submit} className="space-y-6">
      <Field label="Your name" id="ad-name">
        <input
          id="ad-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={form.name}
          onChange={set}
          className="field"
        />
      </Field>
      <Field label="Business name" id="ad-business">
        <input
          id="ad-business"
          name="business"
          type="text"
          autoComplete="organization"
          required
          maxLength={150}
          value={form.business}
          onChange={set}
          className="field"
        />
      </Field>
      <Field label="Phone" id="ad-phone">
        <input
          id="ad-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          minLength={8}
          maxLength={40}
          value={form.phone}
          onChange={set}
          className="field"
        />
      </Field>
      <fieldset>
        <legend className="text-base font-semibold">How many calls do you miss in a normal week?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {missed.map((m) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="missed" value={m} required checked={form.missed === m} onChange={set} className="peer sr-only" />
              <span
                className={cn(
                  "flex min-h-[2.75rem] items-center rounded-full border-2 border-black px-4 font-semibold transition-colors duration-150",
                  "peer-checked:bg-black peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black",
                )}
              >
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {/* Left empty by people, filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ad-hl_ref">Leave this empty</label>
        <input id="ad-hl_ref" name="hl_ref" type="text" tabIndex={-1} autoComplete="off" value={form.hl_ref} onChange={set} />
      </div>

      {state === "failed" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="border-2 border-black p-5 outline-none">
          <p className="font-semibold">That didn&rsquo;t send, and we don&rsquo;t want to lose it.</p>
          <p className="mt-1">
            <a href={mailto} className="link font-semibold">
              Open it as an email
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className="link font-semibold">
              {site.phone}
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-black min-h-[3.5rem] w-full text-lg disabled:cursor-wait disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Call me back"}
      </button>
      <p className="text-sm text-black/75">
        We&rsquo;ll only call about this enquiry. See our{" "}
        <a href="/privacy" className="link">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}
