// Android ばん ダウンロード画面:download.html?id=xxx
(function () {
  const game = gameFromUrl();
  const root = document.getElementById("dl");
  const back = `<a class="back" href="index.html#play">${L("← ゲーム いちらんに もどる", "← Back to the game list")}</a>`;

  if (!game || !(game.apk || game.googlePlay)) {
    root.innerHTML = `${back}
      <div class="empty" style="margin-top:20px">${game
        ? L(`「${esc(game.title)}」の Android ばんは じゅんびちゅう…🐻`, `The Android version of "${esc(game.title)}" is coming soon…🐻`)
        : L("ゲームが みつからなかったよ…🐻", "Game not found…🐻")}</div>`;
    return;
  }

  document.title = `${game.title} ${L("Android ばん ダウンロード", "Android download")} | kumataWorld!`;
  const counter = window.KumataCounter;
  const detail = `game.html?id=${encodeURIComponent(game.id)}`;
  const fileName = game.apk ? decodeURIComponent(game.apk.split("/").pop()) : "";
  const gp = game.googlePlay;
  // Google Play の 公式バッジ(日本語)
  const gpBadge = `<a class="gp-badge" id="gp-btn" href="${esc(gp || "")}" target="_blank" rel="noopener">
      <img src="${L("https://play.google.com/intl/ja/badges/static/images/badges/ja_badge_web_generic.png", "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png")}"
           alt="${L("Google Play で手に入れよう", "Get it on Google Play")}" width="240" height="93"></a>`;
  const apkBtn = game.apk
    ? `<a class="btn green ${gp ? "" : "big "}dl-btn" id="dl-btn" href="${esc(game.apk)}" download>⬇ ${L("APK を ダウンロード", "Download the APK")}</a>
       <div class="dl-file">${esc(fileName)}</div>`
    : "";

  root.innerHTML = `
    ${back}
    <div class="panel dl-card">
      <div class="dl-icon" style="${thumbStyle(game)}">${thumbInner(game)}</div>
      <h1>${esc(game.title)}</h1>
      <p class="dl-sub">🤖 ${L("Android ばん ダウンロード", "Android download")}</p>

      ${DEVICE.android ? "" : L(`<p class="dl-warn">いまの たんまつは ${esc(DEVICE.name)} だよ。<br>Android の スマホ・タブレットで この ページを ひらいてね。</p>`, `<p class="dl-warn">Your device is ${esc(DEVICE.name)}.<br>Please open this page on an Android phone or tablet.</p>`)}

      ${gp ? `${gpBadge}
      <p class="dl-gp-note">${L("Google Play から インストール できるよ!アップデートも 自動で とどくよ。", "Install it from Google Play! Updates come automatically.")}</p>
      ${game.apk ? `<details class="dl-apk-alt"><summary>${L("Google Play が つかえない ときは(APK を ちょくせつ ダウンロード)", "Can't use Google Play? (Download the APK directly)")}</summary>${apkBtn}</details>` : ""}`
      : apkBtn}
      ${counter && counter.enabled ? L(`<div class="dl-count">これまでの ダウンロード <b id="dl-count">-</b> かい</div>`, `<div class="dl-count">Downloaded <b id="dl-count">-</b> <span id="dl-count-u">times</span> so far</div>`) : ""}
    </div>

    ${gp ? "" : `<div class="panel">
      <h2>📲 ${L("インストール ほうほう", "How to install")}</h2>
      <ol class="dl-steps">${L(`
        <li>上の「APK を ダウンロード」を おす</li>
        <li>ダウンロードが おわったら、通知や「ファイル」アプリから ファイルを ひらく</li>
        <li>「この提供元のアプリを許可」と 出たら、オンに する</li>
        <li>「インストール」を おして かんりょう!ホーム画面の アイコンから あそべるよ</li>`, `
        <li>Tap "Download the APK" above</li>
        <li>When the download is done, open the file from the notification or the "Files" app</li>
        <li>If you see "Allow from this source", turn it on</li>
        <li>Tap "Install" and you're done! Play from the icon on your home screen</li>`)}
      </ol>
    </div>`}

    <p class="dl-links">
      ${webglUrl(game) ? `<a class="btn play" href="play.html?id=${encodeURIComponent(game.id)}">🌐 ${L("ブラウザで あそぶ", "Play in your browser")}</a>` : ""}
      ${game.youtube ? `<a class="btn yt" href="${esc(game.youtube)}" target="_blank" rel="noopener" data-yt>🎬 ${L("どうが", "Video")}</a>` : ""}
      <a class="btn" href="${detail}">📝 ${L("ゲームの せつめい", "About the game")}</a>
    </p>`;

  const countEl = document.getElementById("dl-count");
  const show = n => {
    if (countEl && n != null) countEl.textContent = counter.fmt(n);
    const u = document.getElementById("dl-count-u");   // 英語: 1 time / 2 times
    if (u && n != null) u.textContent = n === 1 ? "time" : "times";
  };

  if (counter && counter.enabled) counter.get("downloads", game.id).then(show);

  // APK でも Google Play でも、おされたら ダウンロード かいすうに 数える
  ["dl-btn", "gp-btn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => { if (counter) counter.download(game.id).then(show); });
  });
})();
