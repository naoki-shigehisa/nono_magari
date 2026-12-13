import type { MenuGroup } from "@/content";

/** 終わりに付く（…）を本体と分ける。「白米（ササニシキ）」→ ["白米", "（ササニシキ）"] */
export function splitNote(text: string): [main: string, note: string | null] {
  const match = text.match(/^(.+?)(（.+）)$/);
  return match ? [match[1], match[2]] : [text, null];
}

/**
 * 品名の終わりに付く（…）を、一段小さく薄くして添える。
 * 「季節の野菜 6種（…）」のような長い内訳があっても、品名そのものが先に目に入るようにする。
 */
export function ItemText({ children }: { children: string }) {
  const [main, note] = splitNote(children);
  return (
    <>
      {main}
      {note && <span className="text-[0.86em] text-muted">{note}</span>}
    </>
  );
}

/** おしながきの見出し（定食の名前や「日本酒」など）。下に細い罫を引く */
export function MenuHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="border-b border-line pb-3 font-mincho text-base font-medium tracking-[0.14em] text-ink">
      {children}
    </h4>
  );
}

type Props = {
  groups: MenuGroup[];
  /**
   * グループ名の見せ方。
   * head: 罫を引いた見出し（朝の「〇〇定食」など、グループがそのまま献立の区切りになるとき）
   * sub: 小さなラベル（夜の「冷菜」「温菜」など、「おしながき」の見出しの下に並ぶとき）
   */
  variant?: "head" | "sub";
  /** 広い画面では 2 段に流す。グループが 1 つでも 1 段ぶんの幅に収めて、罫が間延びしないようにする */
  columns?: boolean;
};

/** 小見出し付きの品目リスト */
export function MenuList({ groups, variant = "head", columns = false }: Props) {
  const head = variant === "head";
  const gap = head ? "mb-10" : "mb-6";
  return (
    <div className={columns ? "md:columns-2 md:gap-x-12" : ""}>
      {groups.map((group, i) => (
        <div key={group.title ?? i} className={`break-inside-avoid ${i < groups.length - 1 || columns ? gap : ""}`}>
          {group.title &&
            (head ? (
              <MenuHeading>{group.title}</MenuHeading>
            ) : (
              <h5 className="text-[11px] tracking-[0.2em] text-muted">{group.title}</h5>
            ))}
          <ul
            className={`list-none space-y-2 pl-0 font-mincho text-[0.9375rem] leading-[1.7] tracking-[0.04em] text-body ${
              group.title ? (head ? "mt-4" : "mt-2") : ""
            }`}
          >
            {group.items.map((item) => (
              <li key={item}>
                <ItemText>{item}</ItemText>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
