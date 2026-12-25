import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { NextStep } from "@/components/site/sections";
import { getPost, postDate, posts } from "@/lib/posts";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.summary, modifiedTime: p.updated, images: ["/og.png"] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug);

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
        <p className="mt-6 text-white/60">Updated {postDate(post.updated)}</p>
        <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="max-w-[42rem] text-lg leading-[1.7] text-white/85 lg:col-span-8">
            {post.blocks.map((b, i) =>
              "h" in b ? (
                <h2 key={i} className="title-3 mb-3 mt-12 text-white">
                  {b.h}
                </h2>
              ) : "list" in b ? (
                <ul key={i} className="my-6 border-b border-white/20">
                  {b.list.map((l) => (
                    <li key={l} className="border-t border-white/20 py-3.5 leading-snug">
                      {l}
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="mt-5 first:mt-0">
                  {b.p}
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
              {others.map((o) => (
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
      <NextStep title="Got a job in mind already?" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.summary,
            dateModified: post.updated,
            image: `${site.url}/og.png`,
            author: { "@type": "Organization", name: site.name, url: site.url },
            mainEntityOfPage: `${site.url}/blog/${post.slug}`,
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          }),
        }}
      />
    </>
  );
}
