# nono_magari

朝ごはん屋「野々」と「野々酒場」のサイト。[Next.js](https://nextjs.org)（App Router）+ Tailwind CSS で構成された 1 ページ構成の静的サイトです。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

リポジトリ直下の `docker-compose.yml` で Docker 上でも起動できます（`docker compose up`）。

## ディレクトリ構成

```
app/           ルーティングとグローバル設定（Next.js の規約に従う場所）
  layout.tsx     フォント、メタデータ、構造化データ
  page.tsx       トップページの入口。<Home /> を描画するだけ
  works/page.tsx 実績ページ（/works）の入口。<Works /> を描画するだけ
  sitemap.ts     /sitemap.xml（検索エンジン向け）
  robots.ts      /robots.txt（検索エンジン向け）
  globals.css    Tailwind の読み込み、色（朝・夜）の CSS 変数、縦書きや動きの指定

components/    画面を構成するコンポーネント（セクション単位）
  Home.tsx       Morning / Night の状態を持ち、各セクションを並べる
  Hero.tsx       ロゴと Morning / Night 切替
  Concept.tsx    写真と、縦書きの見出し + 本文のセクション
  PastMenus.tsx  過去メニュー（日付の一覧から 1 回分ずつ、お品書きのように表示）
  MenuList.tsx   小見出し付きの品目リスト
  Info.tsx       店舗情報（次回営業日 / 営業時間 / 住所）
  Works.tsx      実績ページ本体（Morning の配色で固定）
  InstagramCta.tsx
  Footer.tsx     コピーライトと実績ページへのリンク

content/       文言・データ。日々の更新はここだけで済むようにしている
  site.ts        店名、説明文、キーワード、Instagram、住所、アクセスなどサイト全体の情報
  morning.ts     朝ごはん: コンセプト文、店舗情報、過去メニュー
  night.ts       酒場: 同上
  works.ts       出店・イベントなどの実績
  types.ts       上記の型定義
  index.ts       まとめて export

lib/
  layout.ts      セクション共通の幅と左右余白
```

### 方針

- **見た目（components）と中身（content）を分ける。** 営業日やメニューの更新でコンポーネントを触らないようにする。
- **色は `app/globals.css` の CSS 変数に集める。** コンポーネントでは `bg-paper` / `bg-tint` / `text-ink` / `text-body` / `text-muted` / `border-line` を使い、`mode === "night" ? ... : ...` を書かない。朝と夜は `<html data-mode>` で変数ごと切り替わる。
- **書体は 2 つ。** 明朝（`font-mincho`）はロゴと同じ声で話すところ（見出し・コンセプト・おしながき・日付）、ゴシック（既定）は補足やラベルなどの小さな文字。
- **飾りを足さない。** 角丸・影・カードは使わず、写真・文字・細い罫・余白だけで組む。写真は基本切り抜かず、コンセプトの写真だけは大きさを揃えるために同じ枠に入れる。
- **セクションは 1 ファイル 1 コンポーネント。** 新しいセクションを足すときは `components/` に追加し、`Home.tsx` で並べる。

## よくある更新

### 次回の営業日や営業時間を変える

`content/morning.ts` または `content/night.ts` の `info` を編集します。次回の営業日は `nextOpen`（「NEXT OPEN」の下に大きく出ます）、その下に小さく添える Instagram への案内は `nextOpenNote`（省略可。`link` のところが Instagram へのリンクになります）、営業時間や住所は `lines` です。

### 過去メニューを追加する

`content/morning.ts` または `content/night.ts` の `pastMenus` 配列の末尾に 1 件追加します。日付順（古い順）に並べてください。日付の一覧は自動で生成され（年ごと・新しい順）、最新の回が初期表示になります。

```ts
{
  date: "2026/10/11",
  label: "PRE-OPENING",             // 任意
  image: { src: "/xxx.jpg", alt: "...", width: 1200, height: 1600 }, // 任意（public/ に置く）
  food: [
    { title: "冷菜", items: ["..."] },  // title は省略可
  ],
  sake: ["..."],                     // 酒場のみ
}
```

写真は切り抜かずに元の縦横比で表示するので、`width` / `height` に元画像の大きさ（px）を書きます。縦長なら品書きの左に、横長なら品書きの上に置かれます。品名の終わりの `（…）` は、自動で一段小さく表示されます。

### 実績を追加する

`content/works.ts` の `works` 配列の先頭に 1 件追加します（新しい順）。写真は `public/works/` に置き、`images` の 1 枚目が左側に大きく、2 枚目以降がその下に全幅で表示されます。

### コンセプト文を変える

`content/morning.ts` または `content/night.ts` の `concepts` を編集します。見出しと本文は縦書きで表示されます。

- `title` は読点（、）のところで列が変わります。
- `lines` の 1 要素が 1 列になり、途中で折り返しません。1 列が長いとスマホで縦に伸びるので、35 文字くらいまでを目安にしてください。
- `image` には元画像の大きさ（`width` / `height`）を書きます。写真はどのセクションでも同じ大きさの枠に揃えて表示します（縦長は 4:5、横長は 3:2。枠に合わない分は端が少し切れます）。同じページに縦長と横長を混ぜると大きさが揃わないので、向きはそろえてください。

### 色を変える

`app/globals.css` の CSS 変数を編集します。`:root` が朝、`:root[data-mode="night"]` が夜です。色を足すときは、同じファイルの `@property` と `@theme` にも足してください（朝夜の切替でゆっくり移り変わるようになります）。

## 弁当ケータリングの LP（/catering）

Instagram 広告の誘導先。トップや `/works` とは別の見た目（木目の背景・生成りの面）で、見た目と Meta ピクセルは `app/catering/layout.tsx` 以下に閉じている（フッターもこの LP の中に持っている）。Tailwind のクラスで書きにくい見た目（木目に重ねる光と陰・弁当の影・縦書きのお品書き）は `components/catering/catering.module.css` にある。

| パス | 役割 |
|---|---|
| `/catering` | LP 本体 |
| `/catering/apply` | 簡易フォーム（空き日・お見積もりの確認）を埋め込んだページ。ご注文フォームへはテキストリンクで案内 |
| `/catering/thanks` | 送信完了ページ（ここで送信完了を計測する） |

- 文言・価格・条件・フォームの URL は `content/catering.ts`。ファーストビューの文言は広告のクリエイティブ（`../docs/catering/cr_1_2.webp`）と一字一句同じにしている。
- 写真は `public/catering/` に置く。
  - `bento.webp` … ファーストビューの弁当。**背景を透明に切り抜いた画像**で、木目の上に影を付けて置いている。差し替えたら `content/catering.ts` の `heroImage` の縦横も直す。
  - `wood.webp` … 背景の木目。繰り返しても継ぎ目が出ないように加工してある（上下・左右の端がつながる）。差し替えるときも、端がつながる画像にする。
  - `og.jpg` … SNS にリンクを貼ったときの画像（1200×630）。透明な画像は使えないので、木目に弁当を置いた 1 枚を別に持っている。弁当の写真を替えたら、これも作り直す。
  - `delivery-*.webp` … 「お届け実績」の写真。
- 「お届け実績」の文・写真・お品書きは `content/catering.ts` の `example`。木目を使うのはファーストビューだけで、実例から下は生成りの面。実例は写真を左右にずらして置き、見出し・2 枚目の写真に添える文・お品書きは縦書き。お品書きは 1 品 1 行で、品数が増えても幅に収まるように文字の大きさが自動で決まる。
- 計測は `lib/analytics.ts` にまとめている。GA4 はサイト全体（`app/layout.tsx` → `components/GoogleAnalytics.tsx`）、Meta ピクセルは `/catering` 以下だけ（`components/catering/MetaPixel.tsx`）。ID は環境変数で渡し、未設定ならタグを読み込まない。`next dev` では、送るはずだったイベントがコンソールに `[analytics]` 付きで出る。

  ```
  NEXT_PUBLIC_META_PIXEL_ID=（数字のみ）
  NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
  ```

  ビルド時に埋め込まれるので、設定を変えたら再デプロイが要る。

- `/instagram`（Instagram へ転送する短縮 URL）は HTML を返さないので、ブラウザのタグでは数えられない。`app/instagram/route.ts` がサーバー側から GA4 に `instagram_redirect` イベントを送っている（`lib/analytics-server.ts`、Measurement Protocol）。bot とブラウザの先読みは数えない。`?utm_source=flyer` のように付けた UTM はイベントのパラメータとして送られる。

  ```
  GA_API_SECRET=（GA4 管理画面 → データストリーム → Measurement Protocol API secret で発行）
  ```

  未設定なら送らない（転送はする）。`next dev` では GA4 の検証用エンドポイントに送り、結果をコンソールに出す。

- 送信の検知は、フォームの iframe の `load` 2 回目を「送信した」とみなす方法（`components/catering/ApplyForm.tsx`）。**Google フォームが 1 ページ構成であることが前提**で、フォームにセクション（改ページ）を足すと誤検知する。
- ボタンのクリックは `catering_contact_start`（GA4）/ `Contact`（Meta）で数える。`method` は `form`（簡易フォーム。`/catering/apply` を開いたときに送る）/ `instagram_dm` / `form_direct` / `order_form`（ご注文フォーム）、`position` は `hero` / `example`（実例の最後）/ `bottom` / `sticky` / `apply` / `order`。1 セッションで `method` ごとに 1 回だけ送る。
