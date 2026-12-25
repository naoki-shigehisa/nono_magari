import { events, eventsPage, site } from "@/content";
import { delivery } from "@/content/delivery";
import { CONTENT_WIDTH, SECTION_X } from "@/lib/layout";
import { VerticalCopy } from "./Concept";
import { DOOR_LIST, DoorLink } from "./DoorLink";
import { Footer } from "./Footer";
import { InstagramCta } from "./InstagramCta";
import { PageTitle, Section } from "./Section";
import { SiteHeader } from "./SiteHeader";
import { photoSides, WorkEntry } from "./WorkEntry";

/** 出店・イベントのページ本体（朝の配色）。中身は content/events.ts から引く */
export function Events() {
  const { intro, contact } = eventsPage;
  const sides = photoSides(events);
  return (
    <div className="overflow-x-clip bg-paper text-body [line-break:strict]">
      <SiteHeader current="events" />

      <main>
        {/* ページの名前を左に、トップのコンセプトと同じ縦書きを右に */}
        <section className={`${SECTION_X} pt-20 md:pt-32`}>
          <div
            className={`fade-in ${CONTENT_WIDTH} mx-auto flex flex-col gap-y-14 md:flex-row md:items-start md:justify-between`}
          >
            <PageTitle label={intro.label} sub={intro.sub} />
            <VerticalCopy as="p" title={intro.title} lines={intro.lines} className="self-end md:self-auto" />
          </div>
        </section>

        {events.map((work, i) => (
          <WorkEntry
            key={`${work.date}-${work.title}`}
            work={work}
            flip={sides[i]}
            className="pt-24 md:pt-36"
          />
        ))}

        <Section label={contact.label} title={contact.title} lines={contact.lines} className="pt-28 md:pt-44">
          <ul className={DOOR_LIST}>
            <li>
              <DoorLink href={site.instagram.dmUrl} title={contact.dm.title} note={contact.dm.note} external />
            </li>
            <li>
              <DoorLink href={delivery.path} title={contact.delivery.title} note={delivery.summary} />
            </li>
          </ul>
        </Section>
      </main>

      <div className="mt-24 bg-tint md:mt-36">
        <InstagramCta />
      </div>
      <Footer current="events" />
    </div>
  );
}
