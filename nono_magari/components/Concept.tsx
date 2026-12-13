import Image from "next/image";
import type { ConceptSection } from "@/content";

type Props = {
  section: ConceptSection;
  /** 写真を右、文章を左に置く（偶数番目のセクション）。既定は写真が左。写真の大きさは変わらない */
  flip?: boolean;
};

/** 見出しを読点（、）のところで分ける。縦書きで 1 列が長くなりすぎないように */
function splitTitle(title: string): string[] {
  const parts = title.split("、");
  return parts.map((part, i) => (i < parts.length - 1 ? `${part}、` : part)).filter(Boolean);
}

/**
 * 写真の枠。どのセクションでも同じ大きさ・同じ縦横比に揃え、左右の置き場所だけを入れ替える。
 * 縦長の写真は 4:5、横長の写真は 3:2 の枠に入れ、枠からはみ出す分は端が少しだけ切れる。
 */
const FRAME = {
  portrait: {
    box: "w-[80%] md:w-[40%] md:max-w-[720px]",
    ratio: "aspect-[4/5]",
    sizes: "(min-width: 768px) 40vw, 80vw",
  },
  landscape: {
    box: "w-[92%] md:w-[58%] md:max-w-[1000px]",
    ratio: "aspect-[3/2]",
    sizes: "(min-width: 768px) 58vw, 92vw",
  },
} as const;

type VerticalCopyProps = {
  /** 見出し。読点（、）のところで列が変わる */
  title: string;
  /** 本文。1 要素 = 1 列 */
  lines: readonly string[];
  /** 見出しのタグ。ページの見出しが別にあるところでは p にする */
  as?: "h2" | "p";
  className?: string;
};

/** 縦書きの見出し + 本文。ロゴと同じ縦組みで、行の長さの違いをそのまま余白にする */
export function VerticalCopy({ title, lines, as: Heading = "h2", className = "" }: VerticalCopyProps) {
  return (
    <div className={`tategaki font-mincho ${className}`}>
      <Heading className="text-[1.375rem] leading-[1.9] font-medium tracking-[0.3em] text-ink md:text-[1.625rem]">
        {splitTitle(title).map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </Heading>
      <p className="tategaki-lines mr-9 text-sm leading-[2.4] tracking-[0.18em] text-body md:mr-12 md:text-[0.9375rem]">
        {lines.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </p>
    </div>
  );
}

/** 写真と、縦書きの見出し + 本文 */
export function Concept({ section, flip = false }: Props) {
  const { image } = section;
  const frame = FRAME[image.height > image.width ? "portrait" : "landscape"];

  return (
    <section
      className={`mx-auto flex max-w-[1920px] flex-col gap-y-12 pt-20 sm:pt-28 md:items-start md:pt-36 ${
        flip ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      {/* 写真は画面の端まで。左右を入れ替えるときは、スマホでも右端に寄せる */}
      <figure className={`reveal shrink-0 ${frame.box} ${flip ? "ml-auto md:ml-0" : ""}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={frame.sizes}
          className={`h-auto w-full object-cover ${frame.ratio}`}
        />
      </figure>

      <div className={`flex flex-1 px-8 sm:px-10 md:justify-center md:pt-20 ${flip ? "justify-start" : "justify-end"}`}>
        <VerticalCopy title={section.title} lines={section.lines} className="reveal" />
      </div>
    </section>
  );
}
