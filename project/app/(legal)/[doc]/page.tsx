import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageCrumb } from "@/components/site/breadcrumbs";
import { legal, type LegalBlock, type LegalPart } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ doc: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map((doc) => ({ doc }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { doc } = await params;
  if (!legal[doc]) return {};
  return pageMeta(`/${doc}`);
}

const Text = ({ parts }: { parts: LegalPart[] }) => (
  <>
    {parts.map((p, i) =>
      p.href ? (
        <a key={i} href={p.href} className="link">
          {p.t}
        </a>
      ) : (
        <span key={i}>{p.t}</span>
      ),
    )}
  </>
);

/** Runs of list items become one list. */
function group(blocks: LegalBlock[]) {
  const out: (LegalBlock | LegalBlock[])[] = [];
  for (const b of blocks) {
    const last = out[out.length - 1];
    if (b.type !== "li") out.push(b);
    else if (Array.isArray(last)) last.push(b);
    else out.push([b]);
  }
  return out;
}

export default async function LegalPage({ params }: Props) {
  const { doc: slug } = await params;
  const doc = legal[slug];
  if (!doc) notFound();
  return (
    <article className="wrap pb-28 pt-32 sm:pt-44">
      <PageCrumb name={doc.title} href={`/${slug}`} />
      <h1 className="title-1">{doc.title}</h1>
      <p className="mt-6 text-white/60">
        Effective {doc.effective}. Last updated {doc.updated}.
      </p>
      <div className="mt-12 max-w-[44rem] text-[1.0625rem] leading-relaxed text-white/80">
        {group(doc.blocks).map((b, i) =>
          Array.isArray(b) ? (
            <ul key={i} className="mt-3 list-disc space-y-1.5 pl-5 marker:text-white/40">
              {b.map((li, j) => (
                <li key={j}>
                  <Text parts={li.parts} />
                </li>
              ))}
            </ul>
          ) : b.type === "h2" ? (
            <h2 key={i} className="title-3 mt-12 text-white">
              <Text parts={b.parts} />
            </h2>
          ) : b.type === "h3" || b.type === "h4" ? (
            <h3 key={i} className="mt-7 text-lg font-semibold text-white">
              <Text parts={b.parts} />
            </h3>
          ) : (
            <p key={i} className="mt-3">
              <Text parts={b.parts} />
            </p>
          ),
        )}
      </div>
    </article>
  );
}
