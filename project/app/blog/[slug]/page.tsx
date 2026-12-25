import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CompareTable } from "@/components/site/compare-table";
import { JsonLd } from "@/components/site/json-ld";
import { Rich } from "@/components/site/rich";
import { FaqList, NextStep } from "@/components/site/sections";
import { getPost, linksAreLive, livePosts, postDate } from "@/lib/posts";
import { articleSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { author } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => livePosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta(`/blog/${p.slug}`, p);
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = livePosts().filter((p) => p.slug !== post.slug);
  const related = (p: (typeof others)[number]) => p.service?.href === post.service?.href;
  const next = [...others.filter(related), ...others.filter((p) => !related(p))].slice(0, 5);

  // A paragraph that points to an article waits until that article is out.
  const blocks = post.blocks.filter((b) => !("p" in b) || linksAreLive(b.p));

  return (
    <>
      <article className="wrap pb-24 pt-24 sm:pt-32">
        <Breadcrumbs
          trail={[
            { name: "Articles", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]}
        />
        <h1 className="title-2 max-w-[22ch] lg:text-[4.5rem]">{post.title}</h1>
        <p className="mt-6 text-white/60">
          By{" "}
          <Link href={author.href} rel="author" className="link text-white">
            {author.name}
          </Link>
          , {author.title}. Updated {postDate(post.updated)}
        </p>
        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="max-w-[42rem] text-lg leading-[1.7] text-white/85 lg:col-span-8">
            {blocks.map((b, i) =>
              "h" in b ? (
                <h2 key={i} className="title-3 mb-3 mt-12 text-white">
                  {b.h}
                </h2>
              ) : "list" in b ? (
                <ul key={i} className="my-6 border-b border-white/20">
                  {b.list.map((l) => (
                    <li key={l} className="border-t border-white/20 py-3.5 leading-snug">
                      <Rich text={l} />
                    </li>
                  ))}
                </ul>
              ) : "steps" in b ? (
                <ol key={i} className="my-6 border-b border-white/20">
                  {b.steps.map((l, n) => (
                    <li key={l} className="grid grid-cols-[2rem_1fr] border-t border-white/20 py-3.5 leading-snug">
                      <span className="font-display font-semibold text-white">{n + 1}</span>
                      <span>
                        <Rich text={l} />
                      </span>
                    </li>
                  ))}
                </ol>
              ) : "table" in b ? (
                <div key={i} className="my-8">
                  <CompareTable {...b.table} />
                </div>
              ) : (
                <p key={i} className="mt-5 first:mt-0">
                  <Rich text={b.p} />
                </p>
              ),
            )}
            {post.sources && (
              <div className="mt-14 border-t border-white/20 pt-6 text-base">
                <h2 className="font-semibold text-white">Sources, as at {postDate(post.updated)}</h2>
                <ul className="mt-2">
                  {post.sources.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-1.5 text-white/75 underline underline-offset-4 hover:text-white"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <aside className="lg:col-span-4">
            {post.service && (
              <Link href={post.service.href} className="btn-line mb-10">
                {post.service.label}
              </Link>
            )}
            <h2 className="font-semibold">Read next</h2>
            <ul className="mt-3 border-b border-white/20">
              {next.map((o) => (
                <li key={o.slug} className="border-t border-white/20">
                  <Link
                    href={`/blog/${o.slug}`}
                    className="block py-4 text-lg leading-snug decoration-1 underline-offset-4 hover:underline"
                  >
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
      {post.faqs && <FaqList items={post.faqs} title="Questions people ask" />}
      <NextStep title="Got a job in mind already?" />
      <JsonLd data={articleSchema({ ...post, path: `/blog/${post.slug}` })} />
    </>
  );
}
