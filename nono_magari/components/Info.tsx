import Link from "next/link";
import { site, type ShopInfo } from "@/content";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { splitNote } from "./MenuList";

/**
 * 店舗情報（次回営業日 / 営業の案内 / 営業時間 / 住所 / アクセス）。月に一度ほどの営業なので、次回営業日をいちばん大きく見せる。
 * 紹介文の下には、お弁当のページ（/delivery）への入口を 1 行置く
 */
export function Info({ info }: { info: ShopInfo }) {
  const [linkMain, linkNote] = splitNote(site.deliveryLink.label);

  return (
    <section className={`${SECTION_X} pt-24 md:pt-36`}>
      <div className={`reveal ${CONTENT_WIDTH} mx-auto md:grid md:grid-cols-12 md:gap-x-10`}>
        <div className="md:col-span-5">
          <h2 className="font-mincho text-[1.75rem] leading-tight font-medium tracking-[0.2em] text-ink md:text-[2rem]">
            {info.name}
          </h2>
          {info.description && (
            <p className="mt-6 max-w-[30em] text-[13px] leading-[2.1] tracking-[0.04em] wrap-anywhere break-keep">
              {info.description.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          )}
          <p className="mt-5 text-[13px] leading-[2.1] tracking-[0.04em]">
            <Link
              href={site.deliveryLink.href}
              className="border-b border-line pb-0.5 text-ink transition-colors duration-300 hover:border-ink"
            >
              {/* 終わりの（…）は、おしながきの品名と同じく一段小さく添える。狭い画面では、かっこごと次の行へ送る */}
              {linkMain}
              {linkNote && <span className="text-[0.86em] whitespace-nowrap text-muted">{linkNote}</span>}
            </Link>
          </p>
        </div>

        <div className="mt-12 md:col-span-7 md:mt-1">
          <div className="border-t border-line py-7 md:py-9">
            <p className="text-[11px] tracking-[0.25em] text-muted">NEXT OPEN</p>
            <p className="mt-3 font-mincho text-[1.75rem] leading-[1.5] tracking-[0.08em] text-ink md:text-[2.25rem]">
              <NextOpen>{info.nextOpen}</NextOpen>
            </p>
            {info.nextOpenNote && (
              <p className="mt-4 text-[13px] leading-[2] tracking-[0.04em]">
                {info.nextOpenNote.before}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-line pb-0.5 text-ink transition-colors duration-300 hover:border-ink"
                >
                  {info.nextOpenNote.link}
                </a>
                {info.nextOpenNote.after}
              </p>
            )}
            {/* 営業の案内（ご予約・席数・価格の目安）。次回の営業日と一緒に読めるよう、同じ枠の中に小さく並べる */}
            {info.guide && (
              <dl className="mt-6 space-y-1.5 text-[13px] leading-[2] tracking-[0.04em] wrap-anywhere break-keep">
                {info.guide.map((item) => (
                  <div key={item.label} className="grid grid-cols-[6.5em_1fr] gap-x-4">
                    <dt className="pt-[0.3em] text-[11px] tracking-[0.2em] text-muted">{item.label}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <ul className="list-none pl-0 font-mincho text-base tracking-[0.06em] text-ink">
            {info.lines.map((line) => (
              <li key={line} className="border-t border-line py-5">
                {line}
              </li>
            ))}
          </ul>

          {/* 最寄り駅と地図。住所の下に一段小さく添える */}
          <address className="-mt-2 text-[13px] leading-[2] tracking-[0.04em] not-italic">
            {site.access.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="mt-3">
              <a
                href={site.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-line pb-0.5 text-ink transition-colors duration-300 hover:border-ink"
              >
                Google Map
              </a>
            </p>
          </address>
        </div>
      </div>
    </section>
  );
}

/**
 * 次回営業日。「未定（春ごろを予定）」のように（…）が付くときは、
 * そこだけ本文の大きさに落として、日付（や「未定」）が大きく読めるようにする。
 */
function NextOpen({ children }: { children: string }) {
  const [main, note] = splitNote(children);
  return (
    <>
      {main}
      {note && <span className="block text-sm tracking-[0.06em] text-body md:inline md:pl-2 md:text-base">{note}</span>}
    </>
  );
}
