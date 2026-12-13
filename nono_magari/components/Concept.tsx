import Image from "next/image";
import type { ConceptSection } from "@/content";

type Props = {
  section: ConceptSection;
  /** 写真を右に寄せて小さめに置く（2 つ目のセクション）。既定は左いっぱいに大きく */
  flip?: boolean;
};

/** 見出しを読点（、）のところで分ける。縦書きで 1 列が長くなりすぎないように */
function splitTitle(title: string): string[] {
  const parts = title.split("、");
  return parts.map((part, i) => (i < parts.length - 1 ? `${part}、` : part)).filter(Boolean);
}

/**
 * 写真の幅。切り抜かずに元の縦横比で見せるので、縦長・横長それぞれに合う幅を持つ。
 * 1 つ目は画面の左端から大きく、2 つ目は右に寄せて一回り小さく置き、同じ形の繰り返しにしない。
 */
const FIGURE = {
  lead: {
    portrait: { box: "w-[84%] md:w-[46%] md:max-w-[760px]", sizes: "(min-width: 768px) 46vw, 84vw" },
    landscape: { box: "w-[92%] md:w-[58%] md:max-w-[1000px]", sizes: "(min-width: 768px) 58vw, 92vw" },
  },
  flip: {
    portrait: {
      box: "ml-auto w-[68%] md:mr-[8%] md:w-[34%] md:max-w-[520px]",
      sizes: "(min-width: 768px) 34vw, 68vw",
    },
    landscape: {
      box: "ml-auto w-[88%] md:mr-[6%] md:w-[46%] md:max-w-[760px]",
      sizes: "(min-width: 768px) 46vw, 88vw",
    },
  },
} as const;

/** 写真と、縦書きの見出し + 本文。ロゴと同じ縦組みで、行の長さの違いをそのまま余白にする */
export function Concept({ section, flip = false }: Props) {
  const { image } = section;
  const figure = FIGURE[flip ? "flip" : "lead"][image.height > image.width ? "portrait" : "landscape"];

  return (
    <section
      className={`mx-auto flex max-w-[1920px] flex-col gap-y-12 pt-20 sm:pt-28 md:items-start md:pt-36 ${
        flip ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <figure className={`reveal shrink-0 ${figure.box}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={figure.sizes}
          className="h-auto w-full"
        />
      </figure>

      <div className={`flex flex-1 px-8 sm:px-10 md:justify-center md:pt-20 ${flip ? "justify-start" : "justify-end"}`}>
        <div className="tategaki reveal font-mincho">
          <h2 className="text-[1.375rem] leading-[1.9] font-medium tracking-[0.3em] text-ink md:text-[1.625rem]">
            {splitTitle(section.title).map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h2>
          <p className="tategaki-lines mr-9 text-sm leading-[2.4] tracking-[0.18em] text-body md:mr-12 md:text-[0.9375rem]">
            {section.lines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
