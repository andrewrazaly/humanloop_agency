import Link from "next/link";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { NextStep, PageIntro } from "@/components/site/sections";
import { livePosts } from "@/lib/posts";
import { authorSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { author } from "@/lib/site";

export const metadata = pageMeta("/authors/andrew-razaly");

export default function AuthorPage() {
  return (
    <>
      <PageIntro
        title={author.name}
        keyline="Founder of Humanloop"
        above={
          <Breadcrumbs
            trail={[
              { name: "About", href: "/about" },
              { name: author.name, href: author.href },
            ]}
          />
        }
      >
        <p>
          {author.bio} These articles come back to one question: what can an agent do, and where should a person step in? More{" "}
          <Link href="/about" className="link">
            about Humanloop
          </Link>
          .
        </p>
      </PageIntro>
      <section className="wrap pb-24 lg:pb-32">
        <h2 className="title-2 mb-10">Articles</h2>
        <ul className="border-b border-white/20">
          {livePosts().map((p) => (
            <li key={p.slug} className="border-t border-white/20">
              <Link href={`/blog/${p.slug}`} className="group grid gap-x-12 gap-y-2 py-7 lg:grid-cols-12">
                <h3 className="title-3 decoration-1 underline-offset-[6px] group-hover:underline lg:col-span-6">{p.title}</h3>
                <p className="lede text-white/75 lg:col-span-6">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <NextStep title="Got a job in mind already?" />
      <JsonLd data={authorSchema} />
    </>
  );
}
