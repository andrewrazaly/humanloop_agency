import type { Metadata } from "next";
import Link from "next/link";
import { NextStep, PageIntro } from "@/components/site/sections";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Articles on AI for business",
  description: "What AI receptionists cost, what the rules say about chasing invoices and AI people in ads, and where a person should sign off.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageIntro title="Notes on working with agents.">
        <p>What to hand over, what to hold on to and what to be sceptical about.</p>
      </PageIntro>
      <ul className="wrap pb-24 lg:pb-32">
        {posts.map((p) => (
          <li key={p.slug} className="border-t border-white/20 last:border-b">
            <Link href={`/blog/${p.slug}`} className="group grid gap-x-12 gap-y-3 py-9 lg:grid-cols-12 lg:py-12">
              <h2 className="title-3 decoration-1 underline-offset-[6px] group-hover:underline lg:col-span-6 lg:text-[2.25rem]">{p.title}</h2>
              <p className="lede text-white/75 lg:col-span-6">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <NextStep title="Got a job in mind already?" />
    </>
  );
}
