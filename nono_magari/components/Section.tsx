import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";

/** 文を 1 要素 = 1 行で並べる */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </>
  );
}

type PageTitleProps = {
  /** ページの名前（欧文）。大きく置く */
  label: string;
  /** その下に、短い罫と一緒に小さく添える日本語 */
  sub: string;
  /** ページの見出し（h1）にするか。見出しを別に置くページでは p にする */
  as?: "h1" | "p";
};

/** ページの頭に置く名前（Events / Delivery）。トップの「Past Menus」と同じ欧文の明朝で、ひとまわり大きく */
export function PageTitle({ label, sub, as: Tag = "h1" }: PageTitleProps) {
  return (
    <Tag>
      <span className="block font-mincho text-[2.75rem] leading-none tracking-[0.04em] text-ink md:text-[4rem]">
        {label}
      </span>{" "}
      <span className="mt-6 flex items-center gap-x-4 text-[11px] tracking-[0.25em] text-muted md:mt-8">
        <span aria-hidden="true" className="h-px w-8 bg-ink/40" />
        {sub}
      </span>
    </Tag>
  );
}

type SectionTitleProps = {
  /** 小さく添える欧文のラベル（Records / Area など） */
  label: string;
  title: string;
  /** 見出しの下に添える短い文。1 要素 = 1 行 */
  lines?: readonly string[];
};

/** セクションの見出し。トップの店舗情報の「店名 + 短い紹介文」と同じ大きさ・字間 */
export function SectionTitle({ label, title, lines }: SectionTitleProps) {
  return (
    <>
      <p className="text-[11px] tracking-[0.25em] text-muted">{label}</p>
      {/* 9 文字の見出しが、幅 320px の画面でも 1 行に収まる大きさ */}
      <h2 className="mt-4 font-mincho text-[clamp(1.375rem,6.6vw,1.625rem)] leading-[1.5] font-medium tracking-[0.2em] text-ink md:text-[1.875rem]">
        {title}
      </h2>
      {lines && (
        <p className="mt-6 max-w-[30em] text-[13px] leading-[2.1] tracking-[0.04em] wrap-anywhere break-keep">
          <Lines lines={lines} />
        </p>
      )}
    </>
  );
}

type SectionProps = SectionTitleProps & {
  children: React.ReactNode;
  className?: string;
  /** スクロールで浮かび上がらせるか。ページの一番下に来るセクションでは false にする（app/globals.css の .reveal） */
  reveal?: boolean;
};

/**
 * 左に見出し、右に中身を置くセクション。トップの店舗情報と同じ割り方（5 : 7）。
 * 広い画面では、右が長いあいだ見出しが付いてくる。
 */
export function Section({ children, className = "", reveal = true, ...title }: SectionProps) {
  return (
    <section className={`${SECTION_X} ${className}`}>
      <div className={`${reveal ? "reveal" : ""} ${CONTENT_WIDTH} mx-auto md:grid md:grid-cols-12 md:gap-x-10`}>
        <div className="md:col-span-5">
          <div className="md:sticky md:top-10">
            <SectionTitle {...title} />
          </div>
        </div>
        <div className="mt-10 md:col-span-7 md:mt-1">{children}</div>
      </div>
    </section>
  );
}

/** 罫で区切った行の並び（dl）。最後の行の下にも罫を引く */
export function Rows({ children }: { children: React.ReactNode }) {
  return <dl className="border-b border-line">{children}</dl>;
}

/** 罫で区切った 1 行。左に小さな見出し、右に明朝の本文 */
export function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-6 sm:grid sm:grid-cols-[7.5em_1fr] sm:gap-x-6">
      <dt className="text-[11px] tracking-[0.2em] text-muted sm:pt-[0.55em]">{label}</dt>
      <dd className="mt-2 font-mincho text-[0.9375rem] leading-[2] tracking-[0.06em] text-ink sm:mt-0 md:text-base">
        {children}
      </dd>
    </div>
  );
}
