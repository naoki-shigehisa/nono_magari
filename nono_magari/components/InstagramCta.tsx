import { site } from "@/content";
import { SECTION_X } from "@/lib/layout";

/** Instagram への案内。ページの結びに、ロゴと同じく中央に置く */
export function InstagramCta() {
  return (
    <section className={`${SECTION_X} py-24 text-center md:py-36`}>
      <p className="text-xs tracking-[0.2em] text-muted">Follow us on Instagram</p>
      <a
        href={site.instagram.url}
        rel="noopener noreferrer"
        aria-label={`Instagram ${site.instagram.handle}`}
        className="mt-4 inline-block border-b border-line pb-1.5 font-mincho text-[1.625rem] tracking-[0.06em] text-ink transition-colors duration-300 hover:border-ink focus:outline-none focus-visible:border-ink md:text-[2.25rem]"
      >
        {site.instagram.handle}
      </a>
    </section>
  );
}
