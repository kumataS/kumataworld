// 言語の 切りかえ(日本語 / English)。基本は 日本語。
// ・えらんだ 言語は この ブラウザに おぼえる(localStorage "kw_lang")。URL に ?lang=en / ?lang=ja でも 切りかえられる
// ・ページの 文字:HTML は data-en="英語" を つけた ところを 入れかえ、JS は L("日本語", "English") で 書く
// ・ゲームの 名前・説明:games-en.js(KUMATA_GAMES_EN)の 英語を つかう。アイコン画像は そのまま
//   英語が まだ ない ゲームは 日本語の まま 出る
(function () {
  let lang = "ja";
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ja") localStorage.setItem("kw_lang", q);
    if (localStorage.getItem("kw_lang") === "en") lang = "en";
  } catch (e) { /* localStorage が つかえなくても 日本語で 出す */ }

  window.LANG = lang;
  window.L = (ja, en) => (lang === "en" && en != null ? en : ja);
  document.documentElement.lang = lang;

  // ---------- ゲームの 説明を 英語に ----------
  if (lang === "en") {
    const SUBJECT = { 算数: "Math", 国語: "Japanese", 英語: "English", 地理: "Geography", 化学: "Chemistry", 図工: "Arts & Crafts", 美術: "Art", 家庭科: "Home Ec", 音楽: "Music", タイピング: "Typing" };
    const AGE = { "小学生〜": "Ages 6+", "小学校低学年〜": "Ages 6+", "小学校中学年〜": "Ages 8+", "小学校高学年〜": "Ages 10+", "中学生〜": "Ages 12+", "だれでも": "Everyone" };
    const PLAYERS = { "1人": "1 player", "1〜2人": "1-2 players", "1人(AI) / 2〜3人オンライン": "1 player (vs AI) / 2-3 players online", "1人(CPU) / 2人オンライン": "1 player (vs CPU) / 2 players online" };
    const en = window.KUMATA_GAMES_EN || {};
    (window.KUMATA_GAMES || []).forEach(g => {
      const t = en[g.id];
      if (t) {
        if (t.title) g.title = t.title;
        if (t.tagline) g.tagline = t.tagline;
        if (t.description) g.description = t.description;
        if (t.controls) g.controls = t.controls;
      }
      if (g.subject) g.subject = SUBJECT[g.subject] || g.subject;
      if (g.age) g.age = AGE[g.age] || g.age;
      if (g.players) g.players = PLAYERS[g.players] || g.players;
    });
  }

  function setLang(l) {
    try { localStorage.setItem("kw_lang", l); } catch (e) { /* */ }
    const u = new URL(location.href);
    u.searchParams.set("lang", l);   // localStorage が つかえない ときも 切りかわるように
    location.href = u.toString();
  }
  window.setLang = setLang;

  // ---------- HTML の 文字 ----------
  function applyStatic() {
    if (lang === "en") {
      document.querySelectorAll("[data-en]").forEach(el => { el.innerHTML = el.dataset.en; });
      document.querySelectorAll("[data-en-title]").forEach(el => { el.title = el.dataset.enTitle; });
      document.querySelectorAll("[data-en-alt]").forEach(el => { el.alt = el.dataset.enAlt; });
    }
    // ヘッダーの「English / 日本語」ボタン(まなぶ・あそぶ の よこ)
    document.querySelectorAll(".nav").forEach(nav => {
      if (nav.querySelector(".lang-switch")) return;
      const box = document.createElement("span");
      box.className = "lang-switch";
      box.innerHTML =
        `<button type="button" data-lang="en" class="${lang === "en" ? "on" : ""}" aria-pressed="${lang === "en"}"><span class="full">English</span><span class="short">EN</span></button>` +
        `<button type="button" data-lang="ja" class="${lang === "ja" ? "on" : ""}" aria-pressed="${lang === "ja"}">日本語</button>`;
      box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        if (b.dataset.lang !== lang) setLang(b.dataset.lang);
      }));
      nav.appendChild(box);
    });
  }
  // スクリプトは body の さいごで 読むので、もう HTML は できている
  if (document.body) applyStatic();
  else document.addEventListener("DOMContentLoaded", applyStatic);
})();
