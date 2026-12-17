/**
 * lib/analytics.ts の track() のテスト。`npm test`（Node 標準のテストランナー。Node 22.18 以上）。
 *
 * ブラウザは使わず、window・sessionStorage・タグ（fbq / gtag）を代わりのもので置き、時計も手で進める。
 * 実際の Meta / GA4 には何も送らない。
 */
import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";

const PIXEL_ID = "123456789012345";
const GA_ID = "G-TEST00000";

/** 確かめる間隔と、あきらめるまでの時間（lib/analytics.ts の POLL_INTERVAL_MS / GIVE_UP_MS と同じ） */
const POLL = 100;
const GIVE_UP = 10_000;

let store; // sessionStorage の中身
let timers; // 動いているタイマー
let loads = 0;

/**
 * ページを開く（＝モジュールを読み込み直す）。sessionStorage は引き継ぎ、タグは入っていない状態に戻る。
 * 前のページのタイマーは、ブラウザがページを捨てるときと同じように、ここで止める。
 * ID はモジュールの読み込み時に決まるので、設定を変えるときもここで渡す。
 */
async function openPage({ pixel = PIXEL_ID, ga = GA_ID, nodeEnv = "production" } = {}) {
  process.env.NEXT_PUBLIC_META_PIXEL_ID = pixel;
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = ga;
  process.env.NODE_ENV = nodeEnv;
  for (const id of timers) clearInterval(id);
  timers.clear();
  delete window.fbq;
  delete window.gtag;
  return import(`./analytics.ts?load=${++loads}`);
}

/** タグが入る。呼ばれた内容を calls に残す */
function installFbq() {
  window.fbq = mock.fn();
  return window.fbq.mock;
}
function installGtag() {
  window.gtag = mock.fn();
  return window.gtag.mock;
}
const args = (fn) => fn.calls.map((call) => call.arguments);

beforeEach(() => {
  mock.timers.enable({ apis: ["setInterval", "Date"] });
  store = new Map();
  timers = new Set();
  globalThis.window = {
    sessionStorage: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => void store.set(key, String(value)),
      removeItem: (key) => void store.delete(key),
    },
    setInterval: (fn, ms) => {
      const id = setInterval(fn, ms);
      timers.add(id);
      return id;
    },
    clearInterval: (id) => {
      timers.delete(id);
      clearInterval(id);
    },
    location: { search: "", pathname: "/catering/apply" },
  };
});

afterEach(() => {
  mock.timers.reset();
  mock.restoreAll();
  delete globalThis.window;
});

test("タグが無いときは何も呼ばず、印も付けない。タグが入ると 1 回ずつ渡して、印を付ける", async () => {
  const { track } = await openPage();

  assert.equal(track("contact_start", { method: "form", position: "hero" }), true);
  assert.equal(store.has("catering:contact:form"), false, "渡す前に印を付けない");
  assert.equal(timers.size, 1, "タグを待っている");

  mock.timers.tick(250);
  assert.equal(store.has("catering:contact:form"), false);

  const fbq = installFbq();
  const gtag = installGtag();
  mock.timers.tick(POLL);

  assert.equal(fbq.callCount(), 1);
  assert.equal(gtag.callCount(), 1);
  const [verb, name, params, options] = args(fbq)[0];
  assert.deepEqual([verb, name, params], ["track", "Contact", { method: "form", position: "hero" }]);
  const [gaVerb, gaName, gaParams] = args(gtag)[0];
  assert.deepEqual([gaVerb, gaName], ["event", "catering_contact_start"]);
  assert.deepEqual(gaParams, { method: "form", position: "hero", event_id: options.eventID });
  assert.match(options.eventID, /^[0-9a-f-]{36}$/, "Meta と GA4 に同じ eventID を付ける");

  assert.equal(store.get("catering:contact:form"), "1", "渡せたあとに印を付ける");
  assert.equal(timers.size, 0, "渡し終えたらタイマーを止める");

  mock.timers.tick(GIVE_UP * 2);
  assert.equal(fbq.callCount(), 1);
  assert.equal(gtag.callCount(), 1);
});

test("続けて 2 回呼んでも（StrictMode で effect が 2 回動いても）送るのは 1 回", async () => {
  const { track } = await openPage();

  assert.equal(track("contact_start", { method: "form" }), true);
  assert.equal(track("contact_start", { method: "form" }), false, "待っている間の 2 回目");

  const fbq = installFbq();
  const gtag = installGtag();
  mock.timers.tick(POLL);
  assert.equal(track("contact_start", { method: "form" }), false, "渡したあとの 3 回目");
  mock.timers.tick(GIVE_UP);

  assert.equal(fbq.callCount(), 1);
  assert.equal(gtag.callCount(), 1);
  assert.equal(timers.size, 0);
});

test("印がある状態で呼ぶと、送らずに false を返す", async () => {
  store.set("catering:contact:form", "1");
  const { track } = await openPage();
  const fbq = installFbq();
  const gtag = installGtag();

  assert.equal(track("contact_start", { method: "form" }), false);
  mock.timers.tick(GIVE_UP);

  assert.equal(fbq.callCount(), 0);
  assert.equal(gtag.callCount(), 0);
  assert.equal(timers.size, 0, "待たない");
});

test("method が違えば、それぞれ 1 回ずつ送る", async () => {
  const { track } = await openPage();
  const fbq = installFbq();

  assert.equal(track("contact_start", { method: "form" }), true);
  assert.equal(track("contact_start", { method: "instagram_dm", position: "apply" }), true);
  assert.equal(track("contact_start", { method: "instagram_dm", position: "apply" }), false);

  assert.deepEqual(
    args(fbq).map(([, name, params]) => [name, params.method]),
    [
      ["Contact", "form"],
      ["Contact", "instagram_dm"],
    ],
  );
});

test("タグが入っていれば（ボタンを押したとき）、待たずにその場で渡す", async () => {
  const { track } = await openPage();
  const fbq = installFbq();
  const gtag = installGtag();

  assert.equal(track("contact_start", { method: "instagram_dm", position: "sticky" }), true);

  assert.equal(fbq.callCount(), 1, "時計を進めなくても呼ばれている");
  assert.equal(gtag.callCount(), 1);
  assert.equal(store.get("catering:contact:instagram_dm"), "1");
  assert.equal(timers.size, 0, "タイマーを作らない");
  assert.equal(track("contact_start", { method: "instagram_dm", position: "sticky" }), false, "2 回目は false（すぐ移動する）");
});

test("lead：送信済みの印があり、タグが遅れて入る → 1 回ずつ渡して、そのあと印を消す", async () => {
  store.set("catering:submitted", "1");
  const { track } = await openPage();

  assert.equal(track("lead"), true);
  assert.equal(track("lead"), false, "StrictMode の 2 回目");
  mock.timers.tick(300);
  assert.equal(store.get("catering:submitted"), "1", "渡す前に印を消さない");

  const fbq = installFbq();
  const gtag = installGtag();
  mock.timers.tick(POLL);

  assert.equal(fbq.callCount(), 1);
  assert.equal(gtag.callCount(), 1);
  const [verb, name, params, options] = args(fbq)[0];
  assert.deepEqual([verb, name, params], ["track", "Lead", {}]);
  assert.deepEqual(args(gtag)[0], ["event", "generate_lead", { method: "form", event_id: options.eventID }]);
  assert.equal(store.has("catering:submitted"), false, "渡せたあとに印を消す");
  assert.equal(timers.size, 0);

  assert.equal(track("lead"), false, "同じページでもう一度呼んでも送らない");
  const reloaded = await openPage();
  installFbq();
  assert.equal(reloaded.track("lead"), false, "再読み込みしても送らない");
  assert.equal(window.fbq.mock.callCount(), 0);
});

test("lead：送信済みの印が無ければ送らない", async () => {
  const { track } = await openPage();
  const fbq = installFbq();
  const gtag = installGtag();

  assert.equal(track("lead"), false);
  mock.timers.tick(GIVE_UP);

  assert.equal(fbq.callCount(), 0);
  assert.equal(gtag.callCount(), 0);
  assert.equal(timers.size, 0);
});

test("タグが上限の時間まで入らない → 何も送らず、エラーも出さず、タイマーを止める", async () => {
  store.set("catering:submitted", "1");
  const { track } = await openPage();

  assert.equal(track("contact_start", { method: "form" }), true);
  assert.equal(track("lead"), true);
  assert.equal(timers.size, 1, "タイマーは 1 つ");

  mock.timers.tick(GIVE_UP - POLL);
  assert.equal(timers.size, 1, "上限まではあきらめない");
  mock.timers.tick(POLL);
  assert.equal(timers.size, 0, "あきらめたらタイマーを残さない");

  const fbq = installFbq();
  const gtag = installGtag();
  mock.timers.tick(GIVE_UP);
  assert.equal(fbq.callCount(), 0, "あきらめたあとにタグが入っても、送らない");
  assert.equal(gtag.callCount(), 0);

  assert.equal(store.has("catering:contact:form"), false, "渡せていないので、印は付かない");
  assert.equal(store.get("catering:submitted"), "1", "渡せていないので、印は残る");
});

test("渡す前にページを離れたら、次に開いたときに 1 回送れる", async () => {
  store.set("catering:submitted", "1");
  const first = await openPage();
  assert.equal(first.track("contact_start", { method: "form" }), true);
  assert.equal(first.track("lead"), true);
  mock.timers.tick(POLL);
  // ここでページを離れる（タグは入らなかった）

  const second = await openPage();
  assert.equal(second.track("contact_start", { method: "form" }), true);
  assert.equal(second.track("lead"), true);
  const fbq = installFbq();
  const gtag = installGtag();
  mock.timers.tick(POLL);

  assert.deepEqual(args(fbq).map(([, name]) => name), ["Contact", "Lead"]);
  assert.deepEqual(args(gtag).map(([, name]) => name), ["catering_contact_start", "generate_lead"]);
  assert.equal(store.get("catering:contact:form"), "1");
  assert.equal(store.has("catering:submitted"), false);
});

test("Meta と GA4 は別々に待つ：片方だけ先に入ったら、そちらだけ先に渡す", async () => {
  const { track } = await openPage();

  assert.equal(track("contact_start", { method: "form" }), true);
  const fbq = installFbq();
  mock.timers.tick(POLL);

  assert.equal(fbq.callCount(), 1, "先に入った Meta へ渡す");
  assert.equal(store.get("catering:contact:form"), "1", "どちらかに渡せたら、印を付ける");
  assert.equal(timers.size, 1, "GA4 はまだ待っている");
  assert.equal(track("contact_start", { method: "form" }), false);

  mock.timers.tick(2_000);
  const gtag = installGtag();
  mock.timers.tick(POLL);

  assert.equal(gtag.callCount(), 1, "あとから入った GA4 へ渡す");
  assert.equal(args(gtag)[0][2].event_id, args(fbq)[0][3].eventID, "同じ eventID");
  assert.equal(fbq.callCount(), 1, "Meta へは 1 回のまま");
  assert.equal(timers.size, 0);
});

test("片方のタグだけが入るページ（/delivery は GA4 だけ）：GA4 へはその場で渡し、Meta は時間切れでやめる", async () => {
  const { track } = await openPage();
  const gtag = installGtag();

  assert.equal(track("contact_start", { method: "order_form", position: "delivery" }), true);
  assert.equal(gtag.callCount(), 1);
  assert.equal(store.get("catering:contact:order_form"), "1", "押した時点で印が付く");
  assert.equal(track("contact_start", { method: "order_form", position: "delivery" }), false);

  mock.timers.tick(GIVE_UP);
  assert.equal(timers.size, 0, "Meta を待つのをやめる");
  assert.equal(gtag.callCount(), 1);
});

test("ID が未設定のチャネルは待たない", async () => {
  // どちらも未設定：何も呼ばず、待たず、今までどおり「送った」ものとして扱う
  const none = await openPage({ pixel: "", ga: "" });
  let fbq = installFbq();
  let gtag = installGtag();
  assert.equal(none.track("contact_start", { method: "form" }), true);
  assert.equal(timers.size, 0, "待たない");
  assert.equal(fbq.callCount(), 0);
  assert.equal(gtag.callCount(), 0);
  assert.equal(store.get("catering:contact:form"), "1");
  assert.equal(none.track("contact_start", { method: "form" }), false);

  // Meta だけ未設定：GA4 だけを待つ
  store.clear();
  const gaOnly = await openPage({ pixel: "" });
  assert.equal(gaOnly.track("contact_start", { method: "form" }), true);
  assert.equal(timers.size, 1);
  fbq = installFbq();
  mock.timers.tick(POLL);
  assert.equal(fbq.callCount(), 0, "ID が無いチャネルには、タグがあっても渡さない");
  assert.equal(store.has("catering:contact:form"), false);
  gtag = installGtag();
  mock.timers.tick(POLL);
  assert.equal(gtag.callCount(), 1);
  assert.equal(store.get("catering:contact:form"), "1");
  assert.equal(timers.size, 0);

  // 形式の違う ID は、未設定として扱う
  const { META_PIXEL_ID, GA_MEASUREMENT_ID } = await openPage({ pixel: "abc", ga: "UA-1234" });
  assert.deepEqual([META_PIXEL_ID, GA_MEASUREMENT_ID], ["", ""]);
});

test("タグが例外を投げても、画面を止めない（もう一度は渡さない）", async () => {
  const { track } = await openPage();
  window.fbq = mock.fn(() => {
    throw new Error("fbq が壊れている");
  });
  const gtag = installGtag();

  assert.equal(track("contact_start", { method: "form" }), true);
  mock.timers.tick(GIVE_UP);

  assert.equal(window.fbq.mock.callCount(), 1);
  assert.equal(gtag.callCount(), 1);
  assert.equal(timers.size, 0);
});

test("GA4 には、おぼえていた utm_* も付ける", async () => {
  const { track, captureUtm } = await openPage();
  window.location.search = "?utm_source=instagram&utm_campaign=dec&other=1";
  captureUtm();
  installFbq();
  const gtag = installGtag();

  track("contact_start", { method: "form" });

  const { event_id, ...rest } = args(gtag)[0][2];
  assert.deepEqual(rest, { method: "form", utm_source: "instagram", utm_campaign: "dec" });
  assert.equal(typeof event_id, "string");
});

test("開発時は、ID が未設定でも、送るはずだったイベントをコンソールに出す", async () => {
  const info = mock.method(console, "info", () => {});
  const { track } = await openPage({ pixel: "", ga: "", nodeEnv: "development" });

  assert.equal(track("contact_start", { method: "form", position: "hero" }), true);
  assert.equal(track("contact_start", { method: "form", position: "hero" }), false);

  const lines = info.mock.calls.map((call) => call.arguments);
  assert.equal(lines.length, 2, "1 回ぶんだけ出す");
  assert.deepEqual(lines[0].slice(0, 3), ["[analytics] meta", "Contact", { method: "form", position: "hero" }]);
  assert.equal(lines[0].at(-1), "(ID 未設定: 送信なし)");
  assert.deepEqual(lines[1].slice(0, 2), ["[analytics] ga4", "catering_contact_start"]);
  assert.equal(lines[1].at(-1), "(ID 未設定: 送信なし)");
});
