# nono_magari

朝ごはん屋「野々」と「野々酒場」のサイト。[Next.js](https://nextjs.org)（App Router）+ Tailwind CSS で構成された静的サイトです。トップ（朝 / 夜）のほかに、出店・イベントの記録（`/events`）、お弁当のケータリング・デリバリー（`/delivery`）、広告の誘導先の LP（`/lp` 以下。広告ごとに 1 枚）と、そこから進むフォームのページ（`/catering/apply`・`/catering/thanks`）があります。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm test        # 計測（lib/analytics.ts）のテスト。Node 22.18 以上で動く
npm run build
```

リポジトリ直下の `docker-compose.yml` で Docker 上でも起動できます（`docker compose up`）。

## ディレクトリ構成

```
app/           ルーティングとグローバル設定（Next.js の規約に従う場所）
  layout.tsx       フォント、メタデータ、構造化データ
  page.tsx         トップページの入口。<Home /> を描画するだけ
  events/page.tsx  出店・イベントのページ（/events）の入口。メタデータと <Events />
  delivery/page.tsx お弁当のケータリング・デリバリーのページ（/delivery）の入口。メタデータ・構造化データと <Delivery />
  lp/[slug]/        広告ごとの LP（/lp/<名前>）の入口。どの LP もここから出す（中身は content/catering.ts の cateringAdLps）
  catering/         LP から進むフォームのページ（/catering/apply）と、送信完了ページ（/catering/thanks）
  sitemap.ts       /sitemap.xml（検索エンジン向け）
  robots.ts        /robots.txt（検索エンジン向け）
  globals.css      Tailwind の読み込み、色（朝・夜）の CSS 変数、縦書きや動きの指定

components/    画面を構成するコンポーネント（セクション単位）
  Home.tsx       Morning / Night の状態を持ち、各セクションを並べる
  Hero.tsx       ロゴと Morning / Night 切替
  Concept.tsx    写真と、縦書きの見出し + 本文のセクション（縦書きの部分は VerticalCopy として他のページでも使う）
  PastMenus.tsx  過去メニュー（日付の一覧から 1 回分ずつ、お品書きのように表示）
  MenuList.tsx   小見出し付きの品目リスト
  Info.tsx       店舗情報（次回営業日 / 営業の案内 / 営業時間 / 住所）と、お弁当のページへの入口
  InstagramCta.tsx
  Footer.tsx     ロゴ、ほかのページへのリンク（罫で区切った行）、コピーライト。トップ / Events / Delivery で共通

  Events.tsx     出店・イベントのページ本体（Morning の配色で固定）
  Delivery.tsx   お弁当のケータリング・デリバリーのページ本体（同上）
  SiteHeader.tsx トップ以外のページの頭。真ん中にロゴ、左右に Events / Delivery
  LogoMark.tsx   小さく置くロゴ（ロゴ画像の文字の部分だけを切り抜く）
  Section.tsx    ページの名前（PageTitle）、「左に見出し・右に中身」のセクション（Section）、罫で区切った行（Rows / Row）
  WorkEntry.tsx  実績 1 件。写真を画面の端から置き、横に概要・数字・メニューを並べる（Events と Delivery で共通）
  DoorLink.tsx   罫で区切った 1 行ぶんの大きなリンク（ご相談・お見積もりの入口）
  Arrow.tsx      リンクに添える細い矢印
  delivery/DeliveryCta.tsx  /delivery のボタンと入口（押した数を計測するので、ここだけクライアント側で動く）

content/       文言・データ。日々の更新はここだけで済むようにしている
  site.ts        店名、説明文、キーワード、Instagram、住所、アクセスなどサイト全体の情報
  morning.ts     朝ごはん: コンセプト文、店舗情報、過去メニュー
  night.ts       酒場: 同上
  events.ts      出店・イベントのページの文言と、実績
  delivery.ts    お弁当のケータリング・デリバリーのページの文言・検索向けの設定と、お届けの実績
  catering.ts    お弁当の価格・条件・フォームの URL と、LP（/lp 以下の広告ごとの LP）の文言
  types.ts       上記の型定義
  index.ts       まとめて export

lib/
  layout.ts      セクション共通の幅と左右余白
  seo.ts         構造化データの小さな道具（絶対 URL、パンくず）
  catering-lp.ts 弁当ケータリングの LP のメタデータ（どの LP も、検索結果に出さない設定にする）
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

ご予約の方法・席数・価格の目安は `guide`（省略可。書いた項目だけが、次回の営業日の下に小さく並びます）。価格の目安を変えたら、`app/layout.tsx` の構造化データの `priceRange` も同じにします。店名の下の紹介文は `description`、その下の、お弁当のページへのリンクは `content/site.ts` の `deliveryLink` です。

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

### 出店・イベントの実績を追加する（/events）

`content/events.ts` の `events` 配列の先頭に 1 件追加します（新しい順）。写真は `public/events/` に置きます。

- `images` の 1 枚目は、画面の端から大きく置かれます（1 件ごとに左・右が入れ替わります）。
- メニュー表の写真は `menuPhoto` に書くと、メニューの一覧のすぐ下に文章の幅で小さく載ります（`caption` を付けると写真の下に添えられます）。
- 2 枚目以降は、横長ならその下に本文の幅いっぱいで、縦長・正方形なら 1 枚目と反対の端に寄せて置かれます。縦長・正方形の写真には `caption`（1 要素 = 1 行）を付けると、写真の横に縦書きで添えられます。
- `menu` は、値段付きの一覧（既定）か、`layout: "oshinagaki"` で縦書きのお品書きになります。
- ページの頭の文（縦書き）や、終わりの「出店のご相談」の文は、同じファイルの `eventsPage` にあります。

以前の URL（`/works`）は、`next.config.ts` で `/events` へ転送しています。

### お弁当のお届けの実績を追加する（/delivery）

`content/delivery.ts` の `deliveries` 配列の先頭に 1 件追加します（新しい順）。形は出店・イベントの実績と同じです。日付（`date`）・お届け先の区か最寄り駅（`place`）・場面（`occasion`。例: 職場の懇親会）は、載せられるときだけ書きます（書かなかった項目は出ません）。人数は `title` と `stats` に入れます。写真は `public/catering/` に置きます。

### コンセプト文を変える

`content/morning.ts` または `content/night.ts` の `concepts` を編集します。見出しと本文は縦書きで表示されます。

- `title` は読点（、）のところで列が変わります。
- `lines` の 1 要素が 1 列になり、途中で折り返しません。1 列が長いとスマホで縦に伸びるので、35 文字くらいまでを目安にしてください。
- `image` には元画像の大きさ（`width` / `height`）を書きます。写真は朝も夜も、どのセクションでも同じ大きさの縦長の枠（4:5）に揃えて表示します（枠に合わない分は端が切れます）。横長の写真は左右が大きく切れるので、`focus`（CSS の `object-position`。例: `"70% 50%"`）で残したいところを決めてください。

### 色を変える

`app/globals.css` の CSS 変数を編集します。`:root` が朝、`:root[data-mode="night"]` が夜です。色を足すときは、同じファイルの `@property` と `@theme` にも足してください（朝夜の切替でゆっくり移り変わるようになります）。

## お弁当のケータリング・デリバリーのページ（/delivery）

検索から来る人に向けた、お弁当のページ。トップや `/events` と同じ見た目（白い紙・明朝・縦書き・細い罫）で、お届けの実績、お弁当のこと、こんな日に（場面）、お届けエリア、価格とご注文、ご注文の流れ、よくあるご質問、お見積もり・ご注文の入口を 1 ページに並べています。広告の誘導先（`/lp` 以下の LP）とは別のページです。

- **文言とお届けの実績は `content/delivery.ts`。** 価格・ご注文の条件・キャンセル料・ご注文の流れ・ご飯の種類・フォームの URL は `content/catering.ts` のものをそのまま表示しているので、値段や条件を変えるときは `catering.ts` だけ直せば両方のページが変わります（「よくあるご質問」の答えも、そこから組み立てています）。
- **検索向けの設定** は `content/delivery.ts` の `meta`（タイトル・説明文・キーワード）と、ファイルの頭にある `wards`（検索で見つけてもらいたい区）。お届け先はこの区に限らないので、その区だけに届けるように見えない書き方にしています。本文では `otherWard` と並べて「杉並区・中野区・新宿区をはじめ、〜」の形で、見出しの下の文・お届けエリア・よくあるご質問に 1 回ずつ書くだけにし、見出し（h1）やトップからのリンクには入れません。ページの見出し（h1）は `hero.heading`、そのすぐ下の文は `hero.lead` です。タイトルと説明文には、期間限定の価格を入れません。
  - **最寄り駅の例** は `stations`。「お届けエリア」に、区で分けずに 1 行で並びます（表示では「など」が付きます）。実際に届けられる範囲の駅だけを書きます。お受け取りの場所は `pickup` で、区の名前までを書きます。
  - **季節の語** は `seasons` にまとめてあり、`season` を差し替えると、「こんな日に」（`scenes`）と説明文の語が入れ替わります（12〜1月は `seasons.newYear`、2〜3月は `seasons.spring`）。
  - 「価格とご注文」の見出しの下の文（事前予約制）は `order.lines`。条件そのものは `content/catering.ts` の `order.rows` です。
  - 構造化データは `app/delivery/page.tsx`。お弁当のケータリング・デリバリーを `Service`（提供する店・お届けの区・1 人あたりの通常価格・最少の注文数）として表し、パンくず（`BreadcrumbList`）と、ページに出している文と同じ「よくあるご質問」（`FAQPage`）を添えています。
  - 検索結果にいちばん出したいページなので、`/sitemap.xml` には、トップと同じいちばん高い優先度（`priority: 1`）で載せています（`app/sitemap.ts`）。SNS にリンクを貼ったときの画像は、広告の LP と同じ `public/catering/og.jpg` です。
  - 同じ言葉で 2 つのページが競い合わないように、検索結果に出すのはこのページだけにして、広告の LP（`/lp` 以下）とフォームのページ（`/catering` 以下）は検索の対象から外しています（下の節）。
- **お見積もり・ご注文の入口** は、ファーストビューと「価格とご注文」のボタン、ページの終わりの 3 行（お見積もり / ご注文フォーム / Instagram の DM）。お見積もりは `/catering/apply`（簡易フォーム）へ進みます。`/delivery` から進んだ人は、フォームのページ・送信完了ページの「戻る」が `/delivery` に戻ります（`components/catering/ReturnLink.tsx`）。
- **計測** は広告の LP と同じ決まり（下の節）で、`position` が `delivery` になります。`/delivery` には Meta ピクセルを読み込んでいないので、ここで押されたぶんは GA4 だけに送られます。
- ファーストビューの弁当は `public/catering/bento.webp`（背景を透明に切り抜いた画像）を、白い紙の上にそのまま置いています。

## 弁当ケータリングの LP（/lp 以下）と、フォームのページ（/catering 以下）

Instagram 広告の誘導先。トップや `/events`・`/delivery` とは別の見た目（木目の背景・生成りの面）で、見た目と Meta ピクセルは、LP とフォームのページの外枠（`components/catering/CateringShell.tsx`。`app/lp/[slug]/layout.tsx` と `app/catering/layout.tsx` が使う）以下に閉じている（フッターもこの LP の中に持っている）。Tailwind のクラスで書きにくい見た目（木目に重ねる光と陰・弁当の影・縦書きのお品書き・写真の LP のファーストビュー）は `components/catering/catering.module.css` にある。

| パス | 役割 |
|---|---|
| `/lp/<名前>` | LP 本体。広告ごとに 1 枚（下の「広告ごとの LP」） |
| `/catering/apply` | 簡易フォーム（空き日・お見積もりの確認）を埋め込んだページ。ご注文フォームへはテキストリンクで案内 |
| `/catering/thanks` | 送信完了ページ（ここで送信完了を計測する） |

- **以前の LP（`/catering`。12月までの広告の誘導先）は、もう無い。** 古いリンクから `/catering` を開いた人は、`next.config.ts` で `/delivery` へ転送している。
- **検索結果には出さない。** `/lp` 以下の LP と `/catering` 以下の 2 ページは、各ページの `metadata` の `robots` で `noindex` にしていて、`/sitemap.xml` にも載せていない（検索から来る人には `/delivery` を見せる）。`robots.txt` では止めていない（止めると `noindex` を読んでもらえないため）。
- 文言・価格・条件・フォームの URL は `content/catering.ts`。ファーストビューの文言は、LP ごとに、元にした広告のクリエイティブ（`../docs/catering/`）と一字一句同じにしている。
- 写真は `public/catering/` に置く。
  - `bento.webp` … 木の天板の LP の、ファーストビューの弁当。**背景を透明に切り抜いた画像**で、木目の上に影を付けて置いている。差し替えたら `content/catering.ts` の `heroImage` の縦横も直す。
  - `wood.webp` … 背景の木目。繰り返しても継ぎ目が出ないように加工してある（上下・左右の端がつながる）。差し替えるときも、端がつながる画像にする。
  - `og.jpg` … SNS にリンクを貼ったときの画像（1200×630）。透明な画像は使えないので、木目に弁当を置いた 1 枚を別に持っている。弁当の写真を替えたら、これも作り直す。
  - `delivery-*.webp` … 「お届け実績」の写真。`delivery-bento.webp` は、写真の広告と同じ写真で、写真の LP のファーストビューにも使っている（`content/catering.ts` の `photoHeroImage`。広告の写真を替えたら、ここも同じ写真にする）。
- 「お届け実績」の文・写真・お品書きは `content/catering.ts` の `example`。木目を使うのは木の天板の LP のファーストビューだけで、実例から下は生成りの面。実例は写真を左右にずらして置き、見出し・2 枚目の写真に添える文・お品書きは縦書き。お品書きは 1 品 1 行で、品数が増えても幅に収まるように文字の大きさが自動で決まる。
- 計測は `lib/analytics.ts` にまとめている。GA4 はサイト全体（`app/layout.tsx` → `components/GoogleAnalytics.tsx`）、Meta ピクセルは LP（`/lp` 以下）とフォームのページ（`/catering` 以下）だけ（`components/catering/MetaPixel.tsx`）。ID は環境変数で渡し、未設定ならタグを読み込まない。`next dev` では、送るはずだったイベントがコンソールに `[analytics]` 付きで出る。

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
- ボタンのクリックは `catering_contact_start`（GA4）/ `Contact`（Meta）で数える。`method` は `form`（簡易フォーム。`/catering/apply` を開いたときに送る）/ `instagram_dm` / `form_direct` / `order_form`（ご注文フォーム）、`position` は `hero` / `example`（実例の最後）/ `bottom` / `sticky` / `apply` / `order` / `delivery`（`/delivery` に置いたボタン・リンク）。1 セッションで `method` ごとに 1 回だけ送る。
- 送信完了は `generate_lead`（GA4）/ `Lead`（Meta）。`/catering/thanks` を、送信済みの印（`ApplyForm` が付ける）つきで開いたときに 1 回だけ送る。
- **タグは、ページを開いた少しあとに入る。** タグ本体（`fbq` / `gtag`）を差し込む `next/script` は、ページ側の effect よりあとに動くので、ページを開いてすぐ送るイベント（`/catering/apply` の `Contact`、`/catering/thanks` の `Lead`）は、その時点では渡す相手がいない。`lib/analytics.ts` の `track()` は、イベントをいったん積んでおき、タグが入りしだい渡す（0.1 秒ごとに確かめ、10 秒入らなければあきらめる）。「送った」の印（sessionStorage）は、Meta か GA4 のどちらかへ実際に渡せたときに動かすので、渡す前にページを離れた場合は、次の機会にもう一度送れる。`window.fbq` / `window.gtag` を自前で先に定義してはいけない（Meta のスニペットは、`fbq` がすでにあると本体を読み込まない）。

### 広告ごとの LP（/lp 以下）

広告を月ごと・訴求（クリエイティブ）ごとに出し分けるための LP。組み立てはどの LP も同じ（`components/catering/CateringLp.tsx`）で、**LP ごとに変わるところだけ**を `content/catering.ts` の `cateringAdLps` に持っている。お届け実績・お弁当のこと・ご注文の流れ・フォーム（`/catering/apply`・`/catering/thanks`）は、どの LP も共通。

訴求ごとに、見た目の違う広告が 2 種類（木の天板の広告・写真の広告）あるので、LP も 2 枚ずつ持っている。広告を押した人が戸惑わないように、ファーストビューは、元にした広告と同じ見た目で始める。

| URL | 訴求（ファーストビューの見出し） | ファーストビューの見た目 | 元にした広告（`../docs/catering/`） |
|---|---|---|---|
| `/lp/catering_wholesome` | からだがよろこぶ、季節のお弁当。 | 木の天板 | `cr_1_2.webp`（12月までの広告） |
| `/lp/catering_variety` | 好みが分かれても、どれかは好き。 | 木の天板 | `cr_catering_variety.webp` |
| `/lp/catering_asagohanya` | 朝ごはん屋がつくる、季節のお弁当。 | 木の天板 | `cr_catering_asagohanya.webp` |
| `/lp/catering_wholesome_photo` | からだがよろこぶ、季節のお弁当。 | 写真 | `cr_catering_wholesome_photo.webp` |
| `/lp/catering_variety_photo` | 好みが分かれても、どれかは好き。 | 写真 | `cr_catering_variety_photo.webp` |
| `/lp/catering_asagohanya_photo` | 朝ごはん屋がつくる、季節のお弁当。 | 写真 | `cr_catering_asagohanya_photo.webp` |

- **入口は 1 つ。** どの LP も `app/lp/[slug]/page.tsx` から出していて、`cateringAdLps` にある LP だけが、ビルドのときにページになる（一覧にない名前は 404）。
- **LP ごとに書くのは、タイトル・説明文（`meta`）とファーストビュー（`hero`）。** `hero` は、元にした広告と一字一句同じ・同じ順番にする。見出し（`heading`）は、いちばん長い行が狭い画面でも 1 行に収まるように、文字の大きさが自動で決まる（9 文字までの行なら、どの LP も同じ大きさ。10 文字の `/lp/catering_asagohanya` は、幅 393px より狭い画面でわずかに小さくなる）。弁当の写真の下は、上から順に次のものが、書いてあるときだけ出る。
  - `occasion` … 季節・場面の呼びかけ（例: 新年会・キックオフ・撮影の日に）。ページの終わりの見出しの上にも出る。
  - `notice` … ご予約の案内（例: 1月のご予約受付中）。呼びかけの下に、ひとまわり大きく出る。
  - `price` … 大きく出す価格。`/lp/catering_wholesome` は通常の価格（1人 1,800円）を大きく出し、`/lp/catering_variety` と `/lp/catering_asagohanya` は大きくは出さずに、数字の列の真ん中に「おひとり 1,800円」と書いている。
  - `facts` … 数字の列（3 列）。同じファイルの `facts` から 3 つ選んで、広告と同じ順番に並べる。
- **呼びかけ・ご予約の案内・数字の列が同じ広告は、そこを 1 か所にまとめてある。** `/lp/catering_variety`・`/lp/catering_asagohanya` と、写真の LP 3 枚の広告は、ここが同じなので、同じファイルの `januaryNotice` を使っている（1 枚の広告だけ変えるときは、その LP の `hero` に書き分ける）。
- **ファーストビューの見た目は 2 種類（`look`）。** 元にした広告に合わせて選ぶ。
  - 書かない（木の天板） … 木目の上に、切り抜いた弁当を置く（`CateringLp.tsx` の `WoodHero`）。上に書いた `hero` の出かたは、こちらのもの。
  - `look: "photo"`（写真） … 広告と同じ写真を敷き、広告と同じ並び（上にロゴ・見出し・リード、下に弁当）で、同じ文言を置く（`components/catering/PhotoHero.tsx`）。広告は 1 枚の絵なので、写真に薄い白を重ねて小さな文字を置いているが、ページで同じことをすると読みにくい。そこで、写真の上のほう（奥に並んだ弁当）をぼかして白くかすませ、その上に見出しを大きく置いている。手前の弁当には何も重ねない。呼びかけとご予約の案内は、写真の下の端（天板だけのところ）に 1 行で、数字の列は写真のすぐ下の生成りの面に置く（`price` は使わない）。広告の最後の行（ご予約・お問い合わせは Instagram の DM または HP にて）は、ボタンに置き換えている。
  - 写真の LP は、地が木目ではなく生成りになる。ファーストビューより下は、木の天板の LP と同じ。「お届け実績」の 1 枚目はファーストビューと同じ写真だが、ファーストビューでは上のほうをかすませているので、並んだお弁当の全体を見せるために、ここでも出している。
  - 書体は、ほかの LP と同じ明朝体。文字の大きさと位置は、どの画面の幅でも同じ比率になるように、写真の幅に対する割合で決めてある（`catering.module.css` の `.photoFrame` から下）。写真は幅 520px までで、広い画面では真ん中に置かれる。幅 390px の画面で、見出しからボタンまでがファーストビューに収まる。
- **1月からの LP に共通のところ** は、同じファイルの `january` にまとめてある。期間限定の価格（12月まで 1,300円）は出さないので、「ご注文について」の価格は通常の価格（1人 1,800円）だけにし、ボタンの下の DM の文例は 1月の日付にしている。
- フォームのページ・送信完了ページの「戻る」は、見ていた LP に戻る（LP を開いたときにセッションへおぼえる。`components/catering/PageTracker.tsx` → `ReturnLink.tsx`）。フォームのページを直接開いたときなど、おぼえていないときは `/delivery` に戻す。
- 計測は、どの LP も同じ（上の決まり。Meta ピクセルも読み込まれる）。どの広告から来たかは、広告の URL に付けた `utm_*` で見分ける（同じ訴求でも、木の天板の LP と写真の LP は URL が違うので、ページのパスでも見分けられる）。
- **LP をもう 1 枚足すときは、`content/catering.ts` だけを触る。** `adLp("URL の名前", { meta, hero, ...january })` の形で 1 枚つくり、`cateringAdLps` に加えると、`/lp/<URL の名前>` ができる（`app/` には何も足さない）。写真の広告の LP なら、`look: "photo"` を足す。元にした広告の画像は `../docs/catering/` に置いておく。
