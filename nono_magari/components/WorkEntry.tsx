import Image from "next/image";
import type { CSSProperties } from "react";
import type { Work, WorkMenu, WorkPhoto } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { Lines } from "./Section";
import { MenuHeading, splitNote } from "./MenuList";

type Props = {
  work: Work;
  /** 写真を右、文章を左に置く（偶数番目の実績）。既定は写真が左 */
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
 * 写真のない実績は、縦書きのお品書きを、写真の代わりに画面の端から置く（下の MenuSheet）。
 */
export function WorkEntry({ work, flip = false, heading: Heading = "h2", className = "" }: Props) {
  const [main, ...rest] = work.images;
  // 写真の代わりに置くお品書き。写真の場所で見せるので、文章の側のメニューには並べない
  const sheet = main ? undefined : work.menu?.find((group) => group.layout === "oshinagaki");
  const menus = work.menu?.filter((group) => group !== sheet) ?? [];

  const body = (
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

      {menus.length > 0 && (
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 xl:grid-cols-2">
          {menus.map((group, i) => (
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
        <div
          className={`mx-auto flex max-w-[1920px] flex-col gap-y-10 md:items-start ${
            flip ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          {/* 写真は画面の端から。広い画面では、横の文章を読むあいだ写真が付いてくる */}
          <figure
            className={`reveal w-[86%] shrink-0 md:sticky md:top-10 md:w-[40%] md:max-w-[720px] ${
              flip ? "ml-auto md:ml-0" : ""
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

          <div className={`reveal min-w-0 flex-1 ${SECTION_X} md:px-12 lg:px-20`}>
            <div className={`max-w-[600px] ${flip ? "md:ml-auto" : ""}`}>{body}</div>
          </div>
        </div>
      ) : sheet ? (
        // お品書きの列は写真より幅が要るので、横に並べるのは広い画面（lg 以上）だけにする
        <div
          className={`mx-auto flex max-w-[1920px] flex-col gap-y-12 lg:items-center ${
            flip ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          <MenuSheet group={sheet} flip={flip} />
          <div className={`reveal min-w-0 flex-1 ${SECTION_X} lg:px-20`}>
            <div className={`max-w-[600px] ${flip ? "lg:ml-auto" : ""}`}>{body}</div>
          </div>
        </div>
      ) : (
        <div className={SECTION_X}>
          <div className={`reveal ${CONTENT_WIDTH} mx-auto`}>
            <div className="max-w-[600px]">{body}</div>
          </div>
        </div>
      )}

      {rest.map((photo) => (
        <SubPhoto key={photo.src} photo={photo} flip={flip} />
      ))}
    </article>
  );
}

/**
 * 写真のない実績で、写真の代わりに置くお品書き。
 * お弁当に掛ける紙と同じ組み方（右に見出し、そこから左へ 1 品 1 列）で、生成りの面に載せる。
 * 写真と同じく画面の端から置く。スマホでは、品の文字を小さくしないために、画面の幅いっぱいに敷く。
 */
function MenuSheet({ group, flip }: { group: WorkMenu; flip: boolean }) {
  return (
    <div
      className={`reveal w-full shrink-0 bg-tint md:w-[72%] lg:w-[44%] lg:max-w-[720px] ${
        flip ? "ml-auto lg:ml-0" : ""
      }`}
    >
      <div className="oshinagaki-sheet" style={{ "--lines": group.items.length } as CSSProperties}>
        {group.title && <p className="oshinagaki-sheet-title tategaki font-mincho text-ink">{group.title}</p>}
        <div className="oshinagaki-frame">
          <ul className="oshinagaki font-mincho">
            {group.items.map((item) => (
              <li key={item.name}>{item.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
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
