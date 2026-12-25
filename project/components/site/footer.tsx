import Image from "next/image";
import Link from "next/link";
import { serviceGroups } from "@/lib/services";
import { industriesNav, legalNav, site } from "@/lib/site";

const company = [
  { title: "How it works", href: "/how-it-works" },
  { title: "Examples", href: "/examples" },
  { title: "Pricing", href: "/pricing" },
  { title: "Research", href: "/research" },
  { title: "Articles", href: "/blog" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

const popular = [
  { title: "AI voice receptionist", href: "/services/ai-voice-receptionist" },
  { title: "UGC video ads", href: "/services/ai-ugc-video-ads" },
  { title: "Workflow automation", href: "/services/workflow-automation" },
  { title: "Web design", href: "/services/web-design" },
  { title: "AI search visibility", href: "/services/ai-search-visibility" },
  { title: "AI chatbots", href: "/services/ai-chatbots" },
  { title: "Custom AI agents", href: "/services/ai-agents" },
];

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/15 bg-black text-white">
      <div className="wrap py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src="/images/infinity-loop.gif" alt="" width={110} height={82} unoptimized className="-ml-3 contrast-125" />
            <p className="title-3 mt-3 max-w-sm">Great AI agents are better managed together.</p>
            <address className="mt-7 space-y-1 text-base not-italic text-white/75">
              <p>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-[2.25rem] items-center hover:text-white">
                  {site.email}
                </a>
              </p>
              <p>
                <a href={site.phoneHref} className="inline-flex min-h-[2.25rem] items-center hover:text-white">
                  {site.phone}
                </a>
              </p>
              <p className="pt-1.5">
                {site.address.street}, {site.address.city}, {site.address.state}
              </p>
            </address>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-8">
              <FooterList title="Services" items={serviceGroups.map((g) => ({ title: g.name, href: `/services#${g.id}` }))} />
              <FooterList title="Industries" items={[...industriesNav, { title: "All industries", href: "/industries" }]} />
            </div>
            <FooterList title="Start here" items={popular} />
            <FooterList title="Company" items={company} />
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/60">
          <ul className="-ml-0 flex flex-wrap gap-x-6">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-[2.75rem] items-center hover:text-white">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 max-w-3xl">
            © {new Date().getFullYear()} {site.legalName} (ABN{" "}
            <a href={site.abnHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
              {site.abn}
            </a>
            ). We are an Australian AI &amp; Automation Research &amp; Consultancy firm, trademarked and operating in Australia and are not
            affiliated with Humanloop (humanloop.com).
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { title: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-2 text-base text-white/75">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="inline-flex min-h-[2.5rem] items-center hover:text-white">
              {i.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
