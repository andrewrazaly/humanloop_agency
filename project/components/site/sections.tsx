import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/lib/faqs";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

/** Top of every inner page. */
export function PageIntro({ title, children, actions }: { title: string; children?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <header className="wrap pb-16 pt-32 sm:pb-20 sm:pt-44">
      <h1 className="title-1 max-w-[17ch] md:max-w-[19ch]">{title}</h1>
      {children && <div className="lede mt-7 max-w-2xl text-white/75">{children}</div>}
      {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}

/** Every service, split into the agent's part and the person's part. */
export function ServiceLedger() {
  return (
    <div>
      <div aria-hidden className="hidden pb-3 text-base font-semibold lg:grid lg:grid-cols-12">
        <span className="col-span-4" />
        <span className="col-span-4 text-white/75">The agent</span>
        <span className="col-span-4 pl-8 text-sage">You</span>
      </div>
      <ul className="border-b border-white/20">
        {services.map((s) => (
          <li key={s.slug} className="border-t border-white/20 lg:grid lg:grid-cols-12">
            <Link
              href={`/services/${s.slug}`}
              className="group flex items-start justify-between gap-4 pb-4 pt-7 lg:col-span-4 lg:py-9 lg:pr-8"
            >
              <h3 className="title-3 lg:text-[2rem]">{s.name}</h3>
              <ArrowRight aria-hidden className="mt-1.5 h-6 w-6 shrink-0 text-white/50 transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-white lg:mt-2" />
            </Link>
            <p className="pb-6 text-[1.0625rem] leading-relaxed text-white/75 lg:col-span-4 lg:py-9 lg:pr-10">
              <span className="sr-only">The agent: </span>
              {s.agent}
            </p>
            <p className="-mx-4 bg-sage px-4 py-5 text-[1.0625rem] font-medium leading-relaxed text-black sm:-mx-6 sm:px-6 lg:col-span-4 lg:mx-0 lg:-mt-px lg:px-8 lg:pb-9 lg:pt-[2.3125rem]">
              <span className="font-semibold lg:sr-only">You: </span>
              {s.you}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faq() {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
      <h2 className="title-2 lg:col-span-4">Fair questions</h2>
      <div className="border-b border-white/20 lg:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} className="group border-t border-white/20">
            <summary className="flex min-h-[4.25rem] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="relative h-4 w-4 shrink-0">
                <span className="absolute left-0 top-[7px] h-0.5 w-4 bg-current" />
                <span className="absolute left-[7px] top-0 h-4 w-0.5 bg-current transition-transform duration-150 group-open:scale-y-0" />
              </span>
            </summary>
            <p className="lede max-w-2xl pb-7 text-white/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ title = "Your turn.", heading: Heading = "h2", className }: { title?: string; heading?: "h1" | "h2"; className?: string }) {
  return (
    <section id="contact" className={cn("on-light scroll-mt-20 bg-sage text-black", className)}>
      <div className="wrap grid gap-x-16 gap-y-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Heading className="title-1">{title}</Heading>
          <p className="lede mt-6 max-w-md">
            Tell us about one job you&rsquo;d like off your plate. We&rsquo;ll call, ask how it&rsquo;s done now, and tell you whether it&rsquo;s worth automating.
          </p>
          <address className="mt-8 text-lg not-italic">
            <a href={site.phoneHref} className="link flex min-h-[2.75rem] w-fit items-center font-semibold">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="link flex min-h-[2.75rem] w-fit items-center font-semibold">
              {site.email}
            </a>
            <p className="mt-2">
              {site.address.street}, {site.address.city}
            </p>
          </address>
        </div>
        <div className="relative lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/** Closing strip on inner pages. */
export function NextStep({ title, href = "/contact", action = "Book a call" }: { title: string; href?: string; action?: string }) {
  return (
    <section className="on-light bg-sage text-black">
      <div className="wrap flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end lg:py-24">
        <h2 className="title-2 max-w-[18ch]">{title}</h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={href} className="btn-black">
            {action}
          </Link>
          <a href={site.phoneHref} className="link inline-flex min-h-[3rem] items-center text-lg font-semibold">
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
