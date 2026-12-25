"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { plans } from "@/lib/pricing";
import { levels } from "@/lib/services/levels";
import { site } from "@/lib/site";
import { PenTick } from "./pen";

type State = "idle" | "sending" | "sent" | "failed";
const empty = { name: "", email: "", phone: "", service: "", message: "", hl_ref: "" };

type Option = { slug: string; label: string };

/** `services` comes from the server so the full service text stays out of the browser bundle. */
export function ContactForm({ services, idPrefix = "contact" }: { services: Option[]; idPrefix?: string }) {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState<State>("idle");
  const resultRef = useRef<HTMLDivElement>(null);

  // Links around the site can arrive with a service or plan already chosen.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const service = services.find((s) => s.slug === q.get("service"));
    const plan = plans.find((p) => p.id === q.get("plan"));
    const level = levels.find((l) => l.id === q.get("level"));
    if (!service && !plan && !level) return;
    setForm((f) => ({
      ...f,
      service: service?.label ?? f.service,
      message: plan
        ? `I'm interested in the ${plan.name} plan.\n\n`
        : level
          ? `I'm interested in "${level.name}" ($${level.price.toLocaleString("en-AU")}).\n\n`
          : f.message,
    }));
  }, [services]);

  useEffect(() => {
    if (state === "sent" || state === "failed") resultRef.current?.focus();
  }, [state]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      // Only say it was sent if the server says it was sent.
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} className="outline-none" role="status">
        <PenTick draw className="h-16 w-20" />
        <p className="title-3 mt-5">Got it, {form.name.trim().split(/\s+/)[0]}.</p>
        <p className="lede mt-3 max-w-md">Your message is in our inbox. A person will read it and reply to {form.email}.</p>
      </div>
    );
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${form.name || "the website"}`)}&body=${encodeURIComponent(
    [form.message, "", form.service && `About: ${form.service}`, form.name, form.phone]
      .filter((l) => l !== undefined && l !== null)
      .join("\n"),
  )}`;
  const id = (n: string) => `${idPrefix}-${n}`;

  return (
    <form onSubmit={submit} className="space-y-7">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label="Your name" id={id("name")}>
          <input
            id={id("name")}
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
        <Field label="Email" id={id("email")}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={form.email}
            onChange={set}
            className="field"
          />
        </Field>
        <Field label="Phone (optional)" id={id("phone")}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={form.phone}
            onChange={set}
            className="field"
          />
        </Field>
        <Field label="What’s it about?" id={id("service")}>
          <span className="relative block">
            <select id={id("service")} name="service" value={form.service} onChange={set} className="field cursor-pointer pr-9">
              <option value="">Not sure yet</option>
              {services.map((s) => (
                <option key={s.slug} value={s.label}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-1 top-1/2 h-5 w-5 -translate-y-1/2" />
          </span>
        </Field>
      </div>
      <Field label="Which job would you like off your plate?" id={id("message")}>
        <textarea
          id={id("message")}
          name="message"
          required
          maxLength={5000}
          rows={4}
          value={form.message}
          onChange={set}
          className="field resize-y"
        />
      </Field>
      {/* Left empty by people, filled in by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("hl_ref")}>Leave this empty</label>
        <input id={id("hl_ref")} name="hl_ref" type="text" tabIndex={-1} autoComplete="off" value={form.hl_ref} onChange={set} />
      </div>

      {state === "failed" && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="border-2 border-black p-5 outline-none">
          <p className="font-semibold">That didn&rsquo;t send, and we don&rsquo;t want to lose it.</p>
          <p className="mt-1">
            <a href={mailto} className="link font-semibold">
              Open it as an email
            </a>{" "}
            with your message already filled in, or call{" "}
            <a href={site.phoneHref} className="link font-semibold">
              {site.phone}
            </a>
            .
          </p>
        </div>
      )}

      <button type="submit" disabled={state === "sending"} className="btn-black disabled:cursor-wait disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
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
