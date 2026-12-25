import Image from "next/image";
import type { CSSProperties } from "react";
import type { Work, WorkMenu, WorkPhoto } from "@/content";
import { CONTENT_GRID_LG, CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { Lines } from "./Section";
import { MenuHeading, splitNote } from "./MenuList";

/**
 * 実績を並べるときの、写真の左右（true = 写真が右）。写真のある実績だけを数えて、1 件ごとに入れ替える。
 * 写真のない実績は数えない（間に挟まっても、写真の左右の順番が変わらないように）
 */
export function photoSides(works: readonly Work[]): boolean[] {
  let photos = 0;
  return works.map((work) => work.images.length > 0 && photos++ % 2 === 1);
}

type Props = {
  work: Work;
  /** 写真を右、文章を左に置く。既定は写真が左。一覧では photoSides で決める */
  flip?: boolean;
  /** 題の見出しの段。ページの見出し（h1）のすぐ下に並べるなら h2、セクションの見出しの下なら h3 */
  heading?: "h2" | "h3";
  className?: string;
};

/**
 * 実績 1 件（出店・イベント / お弁当のお届け）。
 * トップのコンセプトと同じく、1 枚目の写真を画面の端から置き、その横に概要・数字・メニューを並べる。
 * メニュー表の写真（menuPhoto）は、メニューの一覧のすぐ下に文章の幅で置く。
 * 2 枚目以降は、横長なら本文の幅いっぱいに、縦長・正方形なら反対の端へ寄せて置く。
 * 写真は切り抜かず、元の縦横比のまま見せる。
 * 写真のない実績は、文字だけで組む。メニューの見え方は、写真のある実績と変えない。
 *
 * 広い画面（幅 1024px 以上）では、文章をページのセクションと同じ割り方（12 のうち 7）に載せる。
 * 写真が左の実績と、写真のない実績は、数字とメニューがセクションの中身と同じ縦の線（右の 7）に並び、
 * 写真が右の実績は、文章が本文の左端から始まる。どんなに画面が広くても、実績ごとに左右へずれない。
 */
export function WorkEntry({ work, flip = false, heading: Heading = "h2", className = "" }: Props) {
  const [main, ...rest] = work.images;

  /* 日付・題・概要 */
  const header = (
    <>
      {(work.date || work.label) && (
        <p className="flex items-baseline gap-x-5 text-[11px] tracking-[0.25em] text-muted">
          {work.date && <span className="font-mincho text-sm tracking-[0.1em] text-ink">{work.date}</span>}
          {work.label && <span>{work.label}</span>}
        </p>
      )}

      <Heading className="mt-5 font-mincho text-[1.625rem] leading-[1.5] font-medium tracking-[0.1em] text-ink md:text-[2rem]">
        {work.title}
      </Heading>
      {/* 会場・お届け先と、場面。分かっているものだけを並べる */}
      {(work.place || work.occasion) && (
        <p className="mt-2 text-xs tracking-[0.14em] text-muted">
          {[work.place, work.occasion].filter(Boolean).join(" / ")}
        </p>
      )}

      <p className="mt-8 font-mincho text-[0.9375rem] leading-[2.1] tracking-[0.06em] wrap-anywhere break-keep">
        <Lines lines={work.description} />
      </p>
    </>
  );

  /* 数字・メニュー・関連リンク */
  const details = (
    <>
      {work.stats && (
        <dl className="mt-10 flex divide-x divide-line border-y border-line">
          {work.stats.map((s) => (
            <div key={s.label} className="flex-1 py-6 pl-6 first:pl-0">
              <dt className="text-[11px] tracking-[0.2em] text-muted">{s.label}</dt>
              <dd className="mt-2 font-mincho text-[1.75rem] leading-none tracking-[0.06em] text-ink md:text-[2rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {work.menu && (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 xl:grid-cols-2">
          {work.menu.map((group, i) => (
            <Menu key={group.title ?? i} group={group} />
          ))}
        </div>
      )}

      {/* メニュー表の写真は、どの実績のものか分かるように、メニューの一覧のすぐ下に文章の幅で置く */}
      {work.menuPhoto && (
        <figure className="mt-8">
          <Image
            src={work.menuPhoto.src}
            alt={work.menuPhoto.alt}
            width={work.menuPhoto.width}
            height={work.menuPhoto.height}
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />
          {work.menuPhoto.caption && (
            <figcaption className="mt-3 text-[11px] tracking-[0.2em] text-muted">
              <Lines lines={work.menuPhoto.caption} />
            </figcaption>
          )}
        </figure>
      )}

      {work.link && (
        <p className="mt-10 text-[13px] tracking-[0.04em]">
          <a
            href={work.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-line pb-0.5 text-ink transition-colors duration-300 hover:border-ink"
          >
            {work.link.label}
          </a>
        </p>
      )}
    </>
  );

  return (
    <article className={className}>
      {main ? (
        /*
          スマホでは写真・文章の順に縦へ、幅 768px からは横に並べる。
          幅 1024px からは、写真と文章を同じ枠に重ねて置く（lg:grid）。写真は枠の端（画面の端）に寄せ、
          文章は本文の幅を 12 に割ったうちの 7 に載せるので、写真の幅に引きずられず、ページの縦の線に揃う
        */
        <div
          className={`mx-auto flex max-w-[1920px] flex-col gap-y-10 md:items-start lg:grid lg:grid-cols-1 ${
            flip ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          {/* 写真は画面の端から。広い画面では、横の文章を読むあいだ写真が付いてくる */}
          <figure
            className={`reveal w-[86%] shrink-0 md:sticky md:top-10 md:w-[40%] md:max-w-[720px] lg:col-start-1 lg:row-start-1 ${
              flip ? "ml-auto md:ml-0 lg:justify-self-end" : ""
            }`}
          >
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              sizes="(min-width: 768px) 40vw, 86vw"
              className="h-auto w-full"
            />
          </figure>

          <div className={`reveal min-w-0 flex-1 ${SECTION_X} md:px-12 lg:col-start-1 lg:row-start-1 lg:px-10`}>
            <div className={`max-w-[600px] ${flip ? "md:ml-auto" : ""} ${CONTENT_GRID_LG}`}>
              <div className={flip ? "lg:col-span-7" : "lg:col-span-7 lg:col-start-6"}>
                {header}
                {details}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /*
          写真のない実績。スマホでは、写真のある実績から写真を抜いただけの並びになる。
          広い画面では、片側が空かないように、ページのセクションと同じ割り方（5 : 7）で
          左に日付・題・概要、右に数字とメニューを並べる（右の先頭は、左の頭と高さを揃える）。
          右の 7 は、写真が左の実績の文章と同じ場所なので、数字とメニューが実績をまたいで縦に揃う
        */
        <div className={SECTION_X}>
          <div className={`reveal mx-auto ${CONTENT_GRID_LG}`}>
            <div className="max-w-[600px] lg:col-span-5 lg:max-w-none">{header}</div>
            <div className="max-w-[600px] lg:col-span-7 lg:max-w-none lg:*:first:mt-0">{details}</div>
          </div>
        </div>
      )}

      {rest.map((photo) => (
        <SubPhoto key={photo.src} photo={photo} flip={flip} />
      ))}
    </article>
  );
}

/** メニュー 1 まとまり。値段付きの一覧か、縦書きのお品書き */
function Menu({ group }: { group: WorkMenu }) {
  if (group.layout === "oshinagaki") {
    return (
      // 2 段組みの片方に収めず、横いっぱいに使う
      <div className="xl:col-span-2">
        {group.title && <MenuHeading>{group.title}</MenuHeading>}
        <div className="oshinagaki-frame mt-7">
          <ul className="oshinagaki font-mincho" style={{ "--lines": group.items.length } as CSSProperties}>
            {group.items.map((item) => (
              <li key={item.name}>{item.name}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div>
      {group.title && <MenuHeading>{group.title}</MenuHeading>}
      <ul className="mt-4 list-none space-y-2.5 pl-0 font-mincho text-[0.9375rem] leading-[1.7] tracking-[0.04em]">
        {group.items.map((item) => {
          // 銘柄などの（…）は、値段の行の下に小さく添える
          const [name, note] = splitNote(item.name);
          return (
            <li key={item.name}>
              <div className="flex items-baseline gap-3">
                <span>{name}</span>
                {item.price && (
                  <>
                    {/* 品名と値段をつなぐ点線 */}
                    <span
                      aria-hidden="true"
                      className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-line"
                    />
                    <span className="shrink-0 text-ink tabular-nums">{item.price}</span>
                  </>
                )}
              </div>
              {note && <p className="mt-0.5 text-[0.8125rem] text-muted">{note}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** 2 枚目以降の写真 */
function SubPhoto({ photo, flip }: { photo: WorkPhoto; flip: boolean }) {
  // はっきり横長の写真は、本文の幅いっぱいに。スマホでは左右の余白をなくして、少しでも大きく見せる
  if (photo.width > photo.height * 1.2) {
    return (
      <figure className="reveal mt-14 sm:px-10 md:mt-24">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1200px) 1120px, 100vw"
          className={`${CONTENT_WIDTH} mx-auto h-auto w-full`}
        />
      </figure>
    );
  }

  // 縦長・正方形の写真は、1 枚目と反対の端へ。空いた側に、添える文を縦書きで置く
  // （スマホでは写真の横の下に小さく、広い画面ではトップのコンセプトと同じ大きさで中ほどに）
  return (
    <figure
      className={`reveal mx-auto mt-16 flex max-w-[1920px] items-end md:mt-28 md:items-center ${
        flip ? "flex-row-reverse" : ""
      }`}
    >
      <figcaption className="flex flex-1 justify-center px-4">
        {photo.caption && (
          <p className="tategaki tategaki-lines font-mincho text-[clamp(0.6875rem,3.2vw,0.8125rem)] leading-[2.2] tracking-[0.18em] md:text-[0.9375rem] md:leading-[2.4]">
            {photo.caption.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        )}
      </figcaption>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 768px) 36vw, 70vw"
        className="h-auto w-[70%] md:w-[36%] md:max-w-[640px]"
      />
    </figure>
  );
}
