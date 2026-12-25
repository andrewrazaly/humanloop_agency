import Link from "next/link";
import { PageIntro } from "@/components/site/sections";

export default function NotFound() {
  return (
    <PageIntro
      title="Nothing here to sign off."
      actions={
        <>
          <Link href="/" className="btn-sage">
            Go to the homepage
          </Link>
          <Link href="/contact" className="btn-line">
            Contact us
          </Link>
        </>
      }
    >
      <p>This page doesn&rsquo;t exist, or it moved when we rebuilt the site.</p>
    </PageIntro>
  );
}
