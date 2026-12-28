/* =========================================================
   ゲームの登録ファイル
   ここに 1 つ書き足すと、トップの一覧と詳細ページに自動で出ます。

   id       : games フォルダの中の フォルダ名(英数字・スペースなし)
              → games/<id>/webgl/index.html を 自動で つかう
              → games/<id>/<id>_Icon.png(.jpg) を アイコンとして 自動で つかう(512×512)
   category : "edu"(まなぶ) か "play"(あそぶ)
   subject  : まなぶ の 教科名("算数" など)。「まなぶ」の よこに 水色で 出る
   tagline  : 一覧のカードに出る ひとこと
   description : 詳細ページの説明(\n で改行)
   icon     : そのフォルダに 入れた アイコンの ファイル名(512×512)。"" なら アイコンなし
   thumb    : (書かなくてOK)アイコン以外の画像を つかいたいときだけ
   screenshots : スクリーンショット画像の配列(ファイル名だけなら そのゲームの フォルダの中)
   webgl    : (書かなくてOK)WebGL がまだ ないゲームは webgl: "" で「じゅんびちゅう」
   apk      : APK のダウンロードURL(APK_RELEASE + "ファイル名"。空ならボタンなし)
   youtube  : YouTube ショート動画の URL(書くと 一覧の Android ボタンの 右に「どうが」ボタンが 出る)
   googlePlay : Google Play で 公開中なら その ページの URL(GOOGLE_PLAY + "パッケージ名")。
                書くと Android の ダウンロード画面で Google Play を いちばんに 案内する(APK は 下に のこる)
   controls : { pc: [{key, action}], touch: [{key, action}] }
   seo      : 検索(Google)むけの { title: ページの題名, description: 説明文(120文字くらい)}
   age / players / updated : 情報欄
   ========================================================= */
// Android の APK は GitHub Releases(タグ android)に おく。サイトの 容量(1GB)に 数えられないため。
// https://github.com/kumataS/kumataworld/releases/tag/android
const APK_RELEASE = "https://github.com/kumataS/kumataworld/releases/download/android/";
// Google Play の アプリの ページ(うしろに パッケージ名を つける)
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=";

window.KUMATA_GAMES = [
  // ======================== まなぶ ゲーム ========================
  {
    id: "いちどういっとにふよんじゅうさんけん",
    webgl: "https://kumatas.github.io/kumataworld-games/%E3%81%84%E3%81%A1%E3%81%A9%E3%81%86%E3%81%84%E3%81%A3%E3%81%A8%E3%81%AB%E3%81%B5%E3%82%88%E3%82%93%E3%81%98%E3%82%85%E3%81%86%E3%81%95%E3%82%93%E3%81%91%E3%82%93/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "いちどういっと にふよんじゅうさんけん",
    icon: "いちどういっとにふよんじゅうさんけん_icon.jpg",
    seo: {
      title: "都道府県クイズ「いちどういっと にふよんじゅうさんけん」 無料の地理ゲーム",
      description: "47都道府県の形を見て名前を当てる無料の都道府県クイズゲーム。特産品・観光地・山や川・県庁所在地のヒントつき。小学生の社会・地理の勉強や家庭学習に。PC・iPhoneのブラウザ、Androidアプリで遊べます。",
    },
    category: "edu", subject: "地理",
    tagline: "都道府県の かたちを見て 名前を当てよう!",
    description:
      "47都道府県の かたちが すこしずつ あらわれるよ。名前ボタン(漢字とローマ字つき)から こたえを えらぼう!\n" +
      "じかんが たつと ヒントボールが出てきて、特産品・観光地・山や川・となりの県・県庁所在地などが 見られるよ。\n" +
      "正解は +100点、まちがいは -10点。1問の 制限時間は 1〜99秒で かえられるよ。目指せ 47問 ぜんぶ正解!",
    emoji: "🗾", color: "#45b7ff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "JapanesePrefecture250601.apk",
    youtube: "https://youtube.com/shorts/KtZ7R1oDiDI",
    googlePlay: GOOGLE_PLAY + "com.kumata.japaneseprefectures3",
    controls: {
      pc: [
        { key: "クリック", action: "こたえを えらぶ / ヒントボールを ひらく" },
        { key: "+ / −", action: "1問の 制限時間を かえる" },
        { key: "PAUSE", action: "いちじ停止" },
        { key: "HOME", action: "ホームに もどる" },
      ],
      touch: [
        { key: "タップ", action: "こたえを えらぶ / ヒントボールを ひらく" },
        { key: "スワイプ", action: "こたえの 一覧を スクロール" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "AroundtheWorld!",
    webgl: "https://kumatas.github.io/kumataworld-games/AroundtheWorld%21/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "Around the World!",
    icon: "AroundtheWorld_icon_t.png",
    seo: {
      title: "国当てクイズ「Around the World!」 世界195か国の地理ゲーム",
      description: "国の形を見て国名を当てる無料の世界地理クイズ。人口・面積・首都・世界遺産のヒント、195か国ぜんぶに挑む「195ALL」モード、オンラインランキングつき。地理の勉強や中学受験の対策にも。",
    },
    category: "edu", subject: "地理",
    tagline: "国の かたちを見て 195か国の 名前を当てよう!",
    description:
      "世界の国の かたちが すこしずつ あらわれるよ。国名ボタン(日本語と英語・大陸ごとに色分け)から こたえを えらぼう!\n" +
      "ヒントボールは 3だんかい。人口・面積・GDP → 山・川・湖・世界遺産 → 首都 の じゅんに 出てくるよ。\n" +
      "ふつうモードは 195か国から 47問。「195ALL」モードなら 195か国 ぜんぶに チャレンジ!オンラインランキングも あるよ。",
    emoji: "🌏", color: "#2bc4b4",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "AroundtheWorld.apk",
    youtube: "https://youtube.com/shorts/AwxoGamoApU",
    controls: {
      pc: [
        { key: "クリック", action: "こたえを えらぶ / ヒントボールを ひらく" },
        { key: "+ / −", action: "1問の 制限時間を かえる" },
        { key: "195ALL", action: "195か国 ぜんぶモードを はじめる" },
        { key: "Enter", action: "ランキングの 名前を 決定" },
      ],
      touch: [
        { key: "タップ", action: "こたえを えらぶ / ヒントボールを ひらく" },
        { key: "スワイプ", action: "こたえの 一覧を スクロール" },
      ],
    },
    age: "小学校高学年〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "PlusMinus",
    title: "PlusMinus",
    icon: "PlusMinus_icon_t.png",
    seo: {
      title: "計算パズル「PlusMinus」 10の倍数で消す算数ゲーム",
      description: "+と−と数字のブロックで式をつくり、答えが10の倍数になると消える無料の落ちもの計算パズル。足し算・引き算の練習や頭の体操に。小学生から大人まで、ブラウザとAndroidで遊べます。",
    },
    category: "edu", subject: "算数",
    tagline: "式を つくって 10の倍数で 消す 計算パズル!",
    description:
      "「+」「−」と 数字のブロックが 2個セットで 落ちてくる!ならべて 式を つくり、答えが 10・20・30…(10の倍数)に なったら 列ごと 消えるよ。\n" +
      "数字が ならぶと「5 4 → 54」のように 大きな数に、「− −」と つづけば「+」に 早変わり。\n" +
      "大きな式で 消すほど 高得点!頭の体操にも 計算の練習にも ぴったり。",
    emoji: "➕", color: "#5fd068",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "PlusMinus.apk",
    youtube: "https://youtube.com/shorts/-fAFOR2QXJE",
    controls: {
      pc: [
        { key: "← →", action: "ブロックを 左右に 動かす" },
        { key: "↓", action: "ブロックを 下に 落とす" },
        { key: "Z / X", action: "ブロックを 回転" },
      ],
      touch: [
        { key: "◀ ▶", action: "ブロックを 左右に 動かす(緑のボタン)" },
        { key: "▼", action: "ブロックを 下に 落とす" },
        { key: "青い矢印", action: "ブロックを 回転" },
        { key: "HOME", action: "タイトルに もどる" },
      ],
    },
    age: "小学校低学年〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "Wakuwaku",
    title: "わくわく",
    icon: "wakuwaku_icon_t.png",
    seo: {
      title: "図形パズル「わくわく」 形を枠につめこむ算数ゲーム",
      description: "まる・三角・星など同じ面積の図形を回転させて、枠にいくつ入るか挑戦する無料の図形パズル。全13ステージと自由モード、オンラインランキングつき。図形感覚・空間認識のトレーニングに。",
    },
    category: "edu", subject: "算数",
    tagline: "図形を ぴったり 枠に つめこむ かたちパズル!",
    description:
      "まる・三角・四角・星・ひし形… 同じ面積の 図形を ドラッグして、枠の中に いくつ 入れられるか チャレンジ!\n" +
      "図形は 回転できるけど、ほかの図形や 枠には かさねられないよ。枠と 同じ種類の 図形は つかえないのが ポイント。\n" +
      "全13ステージの「ステージモード」と、枠や制限時間を 自分で えらべる「自由モード」。オンラインランキングも あるよ!",
    emoji: "🔷", color: "#a77bff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "Wakuwaku.apk",
    youtube: "https://youtube.com/shorts/u-W6kRReyog",
    controls: {
      pc: [
        { key: "ドラッグ", action: "図形を 枠に 入れる・動かす" },
        { key: "ホイール / Q・E", action: "図形を 回転" },
        { key: "Delete", action: "えらんだ図形を 消す" },
        { key: "ESC", action: "えらぶのを やめる" },
      ],
      touch: [
        { key: "ドラッグ", action: "図形を 枠に 入れる・動かす" },
        { key: "回転ボタン", action: "図形を 右 / 左に 回す" },
        { key: "枠の外へ", action: "図形を 消す" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/01",
  },
  {
    id: "DiceCalculation",
    title: "Dice Calculation",
    icon: "DiceCaluculation_icon.jpg",
    seo: {
      title: "計算ゲーム「Dice Calculation」 サイコロで式をつくる算数パズル",
      description: "サイコロを転がして出た目と+−で式をつくり、ターゲットの数を目指す無料の計算パズル。1本の式から5×10の盤まで3つのレベル。小学生の計算練習や大人の頭の体操に。ブラウザですぐ遊べます。",
    },
    category: "edu", subject: "算数",
    tagline: "サイコロで 式を つくって ターゲットの 数に しよう!",
    description:
      "サイコロを ころがして 出た目を ならべ、「+」「−」の サイコロと くみあわせて 式を つくろう!\n" +
      "となりに ならんだ 目は「1 と 3 → 13」のように 大きな数に なるよ。式の こたえ(Result)を ターゲット(Target)の 数に できたら クリア!\n" +
      "LEVEL 1 は 1本の 式、LEVEL 2 は 5×5 の たて・よこ 10本、LEVEL 3 は 5×10 の 15本に チャレンジ。",
    emoji: "🎲", color: "#7b8cff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "DiceCalculation.apk",
    youtube: "https://youtube.com/shorts/yZCIWtwvDo0",
    controls: {
      pc: [
        { key: "ドラッグ", action: "サイコロを 上下左右に ころがして 目を かえる" },
        { key: "クリック", action: "「+」と「−」を きりかえる" },
        { key: "+−を ドラッグ", action: "となりの サイコロと 入れかえる" },
        { key: "ReStart", action: "あたらしい もんだいで やりなおす" },
      ],
      touch: [
        { key: "スワイプ", action: "サイコロを 上下左右に ころがして 目を かえる" },
        { key: "タップ", action: "「+」と「−」を きりかえる" },
        { key: "+−を スワイプ", action: "となりの サイコロと 入れかえる" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "クマタのお水屋さん",
    title: "クマタのお水屋さん",
    icon: "kumataMizuya_icon.jpg",
    seo: {
      title: "水はかりパズル「クマタのお水屋さん」 目盛りのない容器で量る無料ゲーム",
      description: "目盛りのない容器だけで、お客さんの注文どおりの量の水を作る算数パズル。水をくむ・うつす・すてるを組み合わせて全30問。答え合わせで最短の手順も見られます。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "算数",
    tagline: "目盛りのない 容器で ピッタリの 水を はかろう!",
    description:
      "小さな クマタの お水屋さん。お客さんが ちゅうもんする 量の 水を、目盛りのない 容器だけで 作って 出そう!\n" +
      "容器を 水で いっぱいにして、べつの 容器に うつして、あまりを すてて… 頭を ひねって ピッタリの 量に しよう。\n" +
      "すてた 水や のこった 水が 少ないほど 高得点。全30問、さいごは 超難関!わからないときは「答え合わせ」で 手順が 見られるよ。",
    emoji: "🥛", color: "#5bc0eb",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "KumataMizuya.apk",
    youtube: "https://youtube.com/shorts/FN5PhJZKEsM",
    controls: {
      pc: [
        { key: "クリック", action: "容器を えらぶ / ボタンを おす" },
        { key: "注ぐ → 容器", action: "えらんだ 容器の 水を べつの 容器へ うつす" },
        { key: "蛇口 / 捨てる", action: "水を いっぱいに する / バケツに すてる" },
        { key: "お客に出す", action: "えらんだ 容器を お客さんに 出す" },
        { key: "Esc", action: "注ぐのを やめる" },
      ],
      touch: [
        { key: "タップ", action: "容器を えらぶ / ボタンを おす" },
        { key: "注ぐ → 容器", action: "えらんだ 容器の 水を べつの 容器へ うつす" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "クマタのパン屋さん",
    title: "クマタのパン屋さん",
    icon: "kumataPan_icon_t.png",
    seo: {
      title: "パン生地切り分けゲーム「クマタのパン屋さん」 目分量で同じ重さに分ける無料ゲーム",
      description: "山のようにふくらんだパン生地を、包丁で切って注文どおりの重さに分ける目分量パズル。同じ重さでN等分、100gを何個・200gを何個など全30問。ずれが少ないほど高得点、早く終えるとスピードボーナス。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "算数",
    tagline: "目分量で ピッタリの 重さに 切り分けよう!",
    description:
      "小さな クマタが パン職人に! 店長の ねこが「〜を ◯個 作るにゃ!」と 注文するよ。\n" +
      "生地の まわりの 2点を タップすると まっすぐ 線が 引かれて、クマタが 大きな 包丁で 切ってくれる。でも クマタの 切り方は ちょっと てきとう…\n" +
      "生地は まん中が ふくらんだ 山の 形。見た目の 大きさだけでなく 高さも 考えて、マスに のせて「配分完了」! ずれが 少ないほど 高得点、全部 のせて 早く 終わると スピードボーナス。全30問。",
    emoji: "🍞", color: "#e8a24a",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "KumataPan.apk",
    youtube: "https://youtube.com/shorts/ZdHpaJXm9L8",
    controls: {
      pc: [
        { key: "切る → 2点クリック", action: "その 2点を むすぶ 線で 生地を 切る" },
        { key: "運ぶ → 生地 → マス", action: "えらんだ 生地を マス(または 作業台)へ 運ぶ" },
        { key: "こね直す", action: "切った 生地を まとめて 元の 形に もどす" },
        { key: "配分完了", action: "採点する" },
      ],
      touch: [
        { key: "切る → 2点タップ", action: "その 2点を むすぶ 線で 生地を 切る" },
        { key: "運ぶ → 生地 → マス", action: "えらんだ 生地を マスへ 運ぶ" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/16",
  },
  {
    id: "AngouMistery(英語版)",
    title: "Mystery of the Lost Island",
    icon: "Mystery_of_the_Lost_Island_icon_t.png",
    seo: {
      title: "英語の暗号解読ゲーム「Mystery of the Lost Island」 無料の謎解きアドベンチャー",
      description: "アルファベットが入れかわった英語の暗号を解読しながら、島の謎を解く無料の謎解きアドベンチャー。解けたセリフには日本語訳も表示できるので、英語の勉強にも。全4話。PC・スマホのブラウザで遊べます。",
    },
    category: "edu", subject: "英語",
    tagline: "英語の 暗号を 解いて 島の なぞを 追え!",
    description:
      "島の 住人たちの 英語は、アルファベットが 入れかわった 暗号に なっていた!\n" +
      "クマタに なって 住人と 話し、島を 調べ、A〜Z の 文字を 入れかえて 暗号を 解読しよう。\n" +
      "「日本語訳」ボタンで、解けた セリフに 日本語訳が 出るよ。全4話、さいごは 26文字 ぜんぶの 解読に チャレンジ!",
    emoji: "🏝️", color: "#3fb8af",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "LostIsland.apk",
    youtube: "https://youtube.com/shorts/EsX2FX4rPKM",
    controls: {
      pc: [
        { key: "クリック", action: "歩く / 話しかける / 調べる / 会話を すすめる" },
        { key: "矢印 / WASD", action: "歩く" },
        { key: "Space / Enter / Z", action: "話しかける・調べる / 会話を すすめる" },
        { key: "Tab", action: "Decoder(文字の 入れかえ)を ひらく・とじる" },
      ],
      touch: [
        { key: "タップ", action: "歩く / 話しかける / 調べる / 会話を すすめる" },
        { key: "Decoder", action: "2つの 文字を えらんで 入れかえる" },
        { key: "ドラッグ", action: "会話ログを スクロール" },
      ],
    },
    age: "小学校高学年〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "AngouMistery(日本語版)",
    title: "動物たちの秘密の屋敷",
    icon: "動物たちの秘密の屋敷_icon_t.png",
    seo: {
      title: "暗号解読ミステリー「動物たちの秘密の屋敷」 ひらがな暗号の無料謎解きゲーム",
      description: "動物たちの言葉は、ひらがなが入れかわった暗号だった。話を聞き、部屋を調べ、五十音パネルで文字を入れかえて解読し、事件の真相を推理する無料の謎解きゲーム。全4話。PC・スマホのブラウザで遊べます。",
    },
    category: "edu", subject: "国語",
    tagline: "ひらがなの 暗号を 解いて 事件を 推理しよう!",
    description:
      "動物たちの 話す ことばは、ひらがなが バラバラに 入れかわった「暗号」に なっていた!\n" +
      "クマタに なって 動物たちと 話し、部屋の 物を 調べ、五十音パネルで 文字を 入れかえて 解読しよう。正しく 解けた 文字は 赤く なるよ。\n" +
      "ことばが 読めたら 事件の 真相を 推理!大きな家・動物の村・森の研究所・古代遺跡の 全4話。",
    emoji: "🔍", color: "#b07cc6",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "AngouMystery.apk",
    youtube: "https://youtube.com/shorts/uOcSFY0eLh4",
    controls: {
      pc: [
        { key: "クリック", action: "歩く / 話しかける / 調べる / 会話を すすめる" },
        { key: "矢印 / WASD", action: "歩く" },
        { key: "Space / Enter / Z", action: "話しかける・調べる / 会話を すすめる" },
        { key: "Tab", action: "解読パネルを ひらく・とじる" },
      ],
      touch: [
        { key: "タップ", action: "歩く / 話しかける / 調べる / 会話を すすめる" },
        { key: "解読パネル", action: "2つの 文字を えらんで 入れかえる" },
        { key: "ドラッグ", action: "会話ログを スクロール" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/14",
  },

  {
    id: "ElementWars",
    webgl: "https://kumatas.github.io/kumataworld-games/ElementWars/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "Oくん 元素の海をいく!(体験版)",
    icon: "ElementWars_icon.jpg",
    seo: {
      title: "「Oくん 元素の海をいく!」 元素を集めて化学反応で戦う3Dアクション 体験版",
      description: "酸素のOくんが元素の世界を冒険する3Dアクションゲームの体験版。元素を集めて化学反応の弾で敵やボスと戦い、元素図鑑を完成させよう。水素・炭素・鉄の3ステージをブラウザで無料で遊べます。",
    },
    category: "edu", subject: "化学",
    tagline: "元素を 集めて 化学反応で たたかえ!",
    description:
      "酸素の Oくんが 元素の世界を 冒険する 3Dアクション!\n" +
      "とちゅうで 集めた 元素を 組みあわせて 化学反応の 弾を うち、敵や ボスを たおそう。集めた 元素は 図鑑で 調べられるよ。\n" +
      "この 体験版では 水素・炭素・鉄の 3ステージが 遊べるよ。(データが 大きいので、はじめの 読みこみに 時間が かかります)",
    emoji: "🧪", color: "#4aa8ff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    controls: {
      pc: [
        { key: "↑ / ↓", action: "前へ / 後ろへ" },
        { key: "← / →", action: "向きを かえる" },
        { key: "E / Q", action: "上へ / 下へ" },
        { key: "Shift", action: "ダッシュ" },
        { key: "Space", action: "弾を うつ" },
        { key: "Z / X", action: "弾を えらぶ" },
        { key: "R", action: "レーダー" },
        { key: "Tab / F", action: "元素図鑑" },
      ],
      touch: [
        { key: "左の スティック", action: "移動" },
        { key: "↑ / ↓ ボタン", action: "上へ / 下へ" },
        { key: "元素ボタン", action: "弾を うつ" },
        { key: "図鑑 / radar", action: "元素図鑑 / レーダー" },
      ],
    },
    apk: APK_RELEASE + "ElementWars.apk",
    youtube: "https://youtube.com/shorts/KcxiohZtlGA",
    age: "小学生〜", players: "1人", updated: "2026/11/15",
  },
  // ======================== あそぶ ゲーム ========================
  {
    id: "BallDown",
    title: "BALL DOWN",
    icon: "BallDown_icon.jpg",
    seo: {
      title: "「BALL DOWN」 円盤をかたむけてボールを穴に落とす無料ゲーム",
      description: "円盤をかたむけてボールを転がし、穴に落として下の段へ進むバランスゲーム。外に落ちたらゲームオーバー。動くじゃま物や回る円盤もある全5ステージ、制限時間120秒。PCはマウス、スマホはタッチで、ブラウザから無料で遊べます。",
    },
    category: "play",
    tagline: "円盤を かたむけて ボールを 穴に 落とそう!",
    description:
      "円盤を かたむけて ボールを ころがし、穴に 落として 下の 段へ 進もう!\n" +
      "円盤の 外に 落ちたら ゲームオーバー。1ステージ 5段、制限時間は 120秒。早く クリアするほど ボーナス点!\n" +
      "上下に 動く じゃま物や、くるくる 回る 円盤も… 全5ステージに チャレンジしよう。",
    emoji: "🔴", color: "#e53935",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "BallDown.apk",
    youtube: "https://youtube.com/shorts/nF_6JgFXe6U",
    controls: {
      pc: [
        { key: "クリック(長押し)", action: "おしている 間、その 方向へ かたむく。円盤の 中心から 遠いほど 強く かたむく" },
      ],
      touch: [
        { key: "タッチ(長押し)", action: "おしている 間、その 方向へ かたむく。中心から 遠いほど 強い" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/16",
  },
  {
    id: "JumpSurvival",
    title: "JUMP SURVIVAL",
    icon: "JumpSurvival_icon.jpg",
    seo: {
      title: "「JUMP SURVIVAL」 板をしならせて跳ぶ無料アクションゲーム",
      description: "板をしならせてジャンプし、トラから逃げて海に浮かぶ土台へ飛び移る物理アクションゲーム。すべる氷山や雲、風と雨などのギミックで全30面。PC・スマホのブラウザとAndroidで無料で遊べます。",
    },
    category: "play",
    tagline: "板を しならせて 飛べ!トラから にげろ!",
    description:
      "板を ドラッグして しならせ、はなすと ぎゃくの方向に ジャンプ!海に うかぶ 土台に 飛び乗れば クリアだよ。\n" +
      "5秒たつと トラに かまれる!天井・落ちてくる岩や雷・海にも 気をつけて。\n" +
      "すべる氷山、しずむ葉っぱ、重くなる白い雲、運ばれる虹… 21面からは 風と雨も!全30面に チャレンジしよう。",
    emoji: "🐯", color: "#ff9a3c",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    controls: {
      pc: [
        { key: "ドラッグ", action: "板を しならせる → はなして ジャンプ" },
        { key: "Space", action: "つぎの面へ / もう一度" },
        { key: "R", action: "もう一度" },
      ],
      touch: [
        { key: "ドラッグ", action: "板を しならせる → はなして ジャンプ" },
        { key: "タップ", action: "もう一度 / つぎの面へ / 面えらび" },
      ],
    },
    apk: "games/JumpSurvival/JumpSurvival.apk",
    youtube: "https://youtube.com/shorts/Ks3ESdybF6E",
    age: "小学生〜", players: "1人", updated: "2026/11/07",
  },
  {
    id: "SkiBigAir",
    webgl: "https://kumatas.github.io/kumataworld-games/SkiBigAir/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "SKI BIG AIR",
    icon: "SkiBigAir_Icon_t.png",
    seo: {
      title: "「SKI BIG AIR」 スキー・スノボのビッグエア 無料スポーツゲーム",
      description: "ビッグキッカーで大ジャンプし、スピン・宙返り・グラブなどの空中技をきめる無料のスキー・スノーボードゲーム。技の難しさと着地で採点されるFREEと、お題に挑むCHALLENGEの2モード。ブラウザですぐ遊べます。",
    },
    category: "play",
    tagline: "大ジャンプで 空中技を きめろ!",
    description:
      "ビッグキッカー 1発勝負!助走 → 踏み切り → 空中技 → 着地 で 高得点を ねらおう。\n" +
      "スピン・宙返り・グラブなど 技の むずかしさ、できばえ、着地の きれいさで 点数が つくよ。\n" +
      "好きな技で 採点される「FREE」と、お題の技に いどむ「CHALLENGE」の 2モード。スキーと スノーボードの キャラから えらべるよ。",
    emoji: "⛷️", color: "#7fd3ff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    controls: {
      pc: [
        { key: "W / S", action: "加速 / ブレーキ" },
        { key: "A / D", action: "左右に 移動" },
        { key: "Space", action: "踏み切り(ジャンプ台の はしで PERFECT)" },
        { key: "ドラッグ", action: "空中で 技を 出す" },
        { key: "Z / X", action: "グラブ" },
        { key: "Shift", action: "回転ストップ" },
        { key: "R", action: "リトライ" },
      ],
      touch: [
        { key: "上スワイプ", action: "スタート / 加速" },
        { key: "下スワイプ", action: "ブレーキ" },
        { key: "JUMP", action: "踏み切り" },
        { key: "空中スワイプ", action: "技を 出す(向きで 技が かわる)" },
        { key: "GRAB L / R", action: "おしている間 グラブ" },
        { key: "タップ", action: "回転ストップ" },
      ],
    },
    apk: APK_RELEASE + "SkiBigAir.apk",
    youtube: "https://youtube.com/shorts/Wqjn0T5uOyg",
    age: "小学生〜", players: "1人", updated: "2026/11/08",
  },
  {
    id: "BallHockey",
    webgl: "https://kumatas.github.io/kumataworld-games/BallHockey/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "BallHockey",
    icon: "BallHockey_icon.jpg",
    seo: {
      title: "「BallHockey」 ボールと弾でたたかう 無料の対戦ホッケーゲーム",
      description: "ボールをはじき返してゴールを守り、弾も撃ちあう対戦ホッケーゲーム。CPU対戦(強さ5段階)と、オンラインの2人対戦。ブラウザで無料ですぐ遊べます。",
    },
    category: "play",
    tagline: "ボールと 弾で たたかう 対戦ホッケー!",
    description:
      "プレイヤーを 左右に 動かして ボールを はじき返し、自分のゴールを まもろう!\n" +
      "ボールを 相手のゴールに 入れるか、弾を 相手に 当てると 1点。弾が へったら、ボールを 壁に 当てると 回復するよ。\n" +
      "「SOLO」は CPU対戦(強さ 5段階)、「DUO」は オンラインで 2人対戦!",
    emoji: "🏒", color: "#ff5c5c",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "BallHockey.apk",
    googlePlay: GOOGLE_PLAY + "com.kumata.ballhockey2",
    youtube: "https://youtube.com/shorts/CrxS8t9G-2U",
    controls: {
      pc: [
        { key: "← →", action: "左右に 移動" },
        { key: "スペース", action: "弾を 発射(画面の ショットボタンでも OK)" },
      ],
      touch: [
        { key: "左右ボタン", action: "左右に 移動" },
        { key: "ショット", action: "弾を 発射" },
      ],
    },
    age: "小学生〜", players: "1人(CPU) / 2人オンライン", updated: "2026/11/08",
  },
  {
    id: "はさみん",
    webgl: "https://kumatas.github.io/kumataworld-games/%E3%81%AF%E3%81%95%E3%81%BF%E3%82%93/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "はさみん",
    icon: "hasaminIcon.png",
    seo: {
      title: "「はさみん」 駒をかこんで取りあう 無料のオンラインボードゲーム",
      description: "相手の駒のまわりをふさいで取り、取った駒を打って使える無料のボードゲーム。AI対戦と、2人・3人のオンライン対戦。囲碁や将棋が好きな人にも。ブラウザとAndroidで遊べます。",
    },
    category: "play",
    tagline: "駒を かこんで 取りあう ボードゲーム!",
    description:
      "ひし形の 盤の上で じゅんばんに 駒を 動かし、相手の駒の まわりを ぜんぶ ふさぐと その駒を 取れるよ。\n" +
      "取った駒は 盤に 打って つかえる!のこった駒と 取った駒の 数で 点数が きまるよ。\n" +
      "ソロ(AI対戦)・デュオ(2人)・トリオ(3人)の オンライン対戦。「待った」の あり / なしも えらべるよ。",
    emoji: "♟️", color: "#9c7bff",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "hasamin.apk",
    googlePlay: GOOGLE_PLAY + "com.kumata.hasamin",
    youtube: "https://youtube.com/shorts/RaU-YiXW5iQ",
    controls: {
      pc: [
        { key: "クリック", action: "自分の駒を えらぶ" },
        { key: "A〜F", action: "えらんだ移動先へ 動かす(クリックでもOK)" },
        { key: "取った駒", action: "クリック → 打つ場所を えらぶ" },
        { key: "待った", action: "1手 もどす" },
      ],
      touch: [
        { key: "タップ", action: "駒を えらぶ → 移動先を タップ" },
        { key: "待った", action: "1手 もどす" },
      ],
    },
    age: "小学生〜", players: "1人(AI) / 2〜3人オンライン", updated: "2026/10/31",
  },
  {
    id: "GoritaDaidasso",
    title: "ゴリタ大脱走",
    icon: "ゴリタ大脱走_icon.jpg",
    seo: {
      title: "「ゴリタ大脱走」 岩をおして迷路から脱出する 無料パズルゲーム",
      description: "ゴリラのゴリタが岩をおして道をひらき、ゴールを目指す倉庫番風のパズルアクション。体力とバナナ、追いかけてくるスライムに注意。11×11から101×101マスの大迷路まで全10ステージ。ブラウザとAndroidで無料。",
    },
    category: "play",
    tagline: "岩を おして 檻から 脱出!ゴリラの パズルアクション",
    description:
      "檻に とじこめられた ゴリラの「ゴリタ」が、岩を おして 道を ひらき、ゴールの扉を めざすよ。\n" +
      "岩を おすたびに 体力を つかう!バナナで 回復しながら、どの岩を おすか よく考えよう。\n" +
      "追いかけてくる スライムは 岩で はさんで やっつけろ!11×11マスから 101×101マスの 大迷路まで、全10ステージ。",
    emoji: "🦍", color: "#8d6e63",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "GoritaDaidasso.apk",
    youtube: "https://youtube.com/shorts/Gyq7auhMUlI",
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "移動(岩に向かうと おす)" },
        { key: "R", action: "リトライ" },
        { key: "Enter / Space", action: "決定" },
      ],
      touch: [
        { key: "方向ボタン", action: "移動(おしっぱなしで 連続)" },
        { key: "スワイプ", action: "1マスずつ 移動" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "GoritaDaidasso2",
    title: "ゴリタ大脱走2",
    icon: "ゴリタ大脱走2_icon.jpg",
    seo: {
      title: "「ゴリタ大脱走2」 色ブロックで迷路を作りかえる 無料パズルゲーム",
      description: "ブロックを叩くと同じ色のブロックがいっせいに上下し、迷路の形が変わる頭脳派パズル。ターン制で動くスライムを落とし穴にはめながらゴールへ。全10ステージ。ブラウザとAndroidで無料で遊べます。",
    },
    category: "play",
    tagline: "色のブロックを ぶっ叩いて 迷路を 作りかえろ!",
    description:
      "ゴリタが またまた 大脱走!となりの ブロックを 叩くと、同じ色の ブロックが ぜんぶ いっしょに 上がったり 下がったり!\n" +
      "上がったブロックは 壁、下がったブロックは 通路。叩くたびに 迷路の かたちが ガラッと かわるよ。\n" +
      "スライムは ゴリタが 1歩 動くたびに 1歩 動く ターン制。落とし穴に ハメながら ゴールを めざそう!全10ステージ。",
    emoji: "🦍", color: "#ffd23f",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "GoritaDaidasso2.apk",
    youtube: "https://youtube.com/shorts/8G6xtOghUmY",
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "移動" },
        { key: "I J K L", action: "ブロックを 叩く / 落とし穴を つくる" },
        { key: "Space / Tab", action: "「叩く」と「落とし穴」を 切りかえ" },
        { key: "R", action: "リトライ" },
        { key: "H", action: "あそびかた" },
      ],
      touch: [
        { key: "左のボタン", action: "移動(スワイプでもOK)" },
        { key: "右のボタン", action: "叩く / 落とし穴を つくる" },
        { key: "切りかえ", action: "「叩く」と「落とし穴」を 切りかえ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/10/29",
  },
  {
    id: "GoritaDaidasso3",
    title: "ゴリタ大脱走3",
    icon: "Gorita3_icon.jpg",
    seo: {
      title: "「ゴリタ大脱走3」 背中の磁石で岩を引っぱる 無料迷路パズル",
      description: "背中に磁石をつけたゴリタが、岩を引っぱってスライムの通り道をふさぎ、迷路から脱出するパズルアクション。バナナで岩をこわして危機を脱出！全30ステージ、最大101×101の巨大迷路。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "磁石で 岩を 引っぱって スライムを ふさげ!",
    description:
      "ゴリタの 背中には 磁石!はなれるように 歩くと 岩が ついてくるよ(押すことは できない)。\n" +
      "岩で 道を ふさいで、おいかけてくる スライムを よけながら 光る ゴールの とびらを めざそう。\n" +
      "バナナを 使えば 前の 岩を こわせる!迷路は だんだん 大きくなって、最後は 101×101。全30ステージ!",
    emoji: "🦍", color: "#8d6e63",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "GoritaDaidasso3.apk",
    youtube: "https://youtube.com/shorts/yIU4yRxzO80",
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "ゴリタが 歩く(おしっぱなしで 歩きつづける)" },
        { key: "Space / X", action: "バナナで 前の 岩を こわす" },
        { key: "R", action: "やり直し" },
        { key: "P", action: "画面の 十字ボタンを 出す・消す" },
      ],
      touch: [
        { key: "▲▼◀▶ / スワイプ", action: "ゴリタが 歩く" },
        { key: "バナナボタン", action: "前の 岩を こわす" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "GoritaDaidasso4",
    title: "ゴリタ大脱走4",
    icon: "Gorita4_icon.jpg",
    seo: {
      title: "「ゴリタ大脱走4」 回転扉でスライムをまく 無料迷路パズル",
      description: "ゴリタがさわった回転扉を回して通り道を変え、追いかけてくるスライムをまいて脱出するパズル。赤い扉は全部いっしょに回る！手持ちの扉と入れかえることもできます。全10ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "回転扉を 回して スライムを まけ!",
    description:
      "ゴリタが さわっている 回転扉(I字・L字)を 回すと、通り道が かわるよ。追いかけてくる スライムを まいて 脱出しよう!\n" +
      "赤い扉は ステージの 赤い扉が ぜんぶ いっしょに 回る。白い扉は その扉だけ。\n" +
      "手持ちの 扉 3まいと 入れかえることも できるよ(白か 赤か えらべる)。光る ゴールの とびらを めざせ!全10ステージ。",
    emoji: "🚪", color: "#c0392b",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "GoritaDaidasso4.apk",
    youtube: "https://youtube.com/shorts/6TZkSuFnfNA",
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "ゴリタが 歩く" },
        { key: "Space / X", action: "さわっている 扉を 右回し" },
        { key: "Z", action: "左回し" },
        { key: "E / C", action: "扉の 交換パネルを ひらく" },
        { key: "R", action: "やり直し" },
        { key: "H", action: "あそびかた(タイトル)" },
      ],
      touch: [
        { key: "十字ボタン / スワイプ", action: "ゴリタが 歩く" },
        { key: "右回し / 左回し", action: "さわっている 扉を 回す" },
        { key: "交換", action: "手持ちの 扉と 入れかえる" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "CatsWayHome",
    title: "Cat's Way Home",
    icon: "CatsWayHome_icon.jpg",
    seo: {
      title: "「Cat's Way Home」 動くブロックをよけてねこを家へ 無料パズルゲーム",
      description: "ねこが1マス動くたびに、命令どおりに色のブロックがいっせいに動く先読みパズル。ぶつからないように進んで、ねこをおうちへ帰そう。全10ステージ、手数ランキングつき。ブラウザとAndroidで無料。",
    },
    category: "play",
    tagline: "動くブロックを よけて ねこを おうちへ!",
    description:
      "ねこが 1マス 動くたびに、矢印の 命令(例:「赤・上」)に したがって その色の ブロックが ぜんぶ 1マス 動くよ。\n" +
      "先の命令を 読んで、ぶつからないように すすもう。おうちに 着けば クリア!\n" +
      "全10ステージ。少ない 手数ほど 上位の ランキングも あるよ。",
    emoji: "🐱", color: "#ff6b9d",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "CatsWayHome.apk",
    youtube: "https://youtube.com/shorts/8Qdqi3AG8CU",
    controls: {
      pc: [
        { key: "矢印キー", action: "ねこが 1マス 移動" },
        { key: "Space", action: "待機(1手 つかう)" },
        { key: "R", action: "やり直し" },
        { key: "G", action: "つぎのステージ" },
        { key: "K", action: "ランキング" },
      ],
      touch: [
        { key: "スワイプ", action: "ねこが 移動" },
        { key: "十字ボタン", action: "ねこが 移動" },
        { key: "待機", action: "その場で 待つ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/10/31",
  },
  {
    id: "Cat'sWayHome2",
    title: "Cat's Way Home 2",
    icon: "Cat'sWayHome2_icon.jpg",
    seo: {
      title: "「Cat's Way Home 2」 マスをスライドして道をつなぐ 無料パズルゲーム",
      description: "ねこを歩かせるか、マスをスライドして道をつなぐかを1手ずつ選び、4すみのおうちを目指すパズル。近づいてくるスライムに注意。5×5から9×9まで。ブラウザとAndroidで無料で遊べます。",
    },
    category: "play",
    tagline: "マスを 動かして 道を つなげ、ねこを おうちへ!",
    description:
      "盤の まんなかに いる ねこを、4すみの どこかに ある おうちまで 帰してあげよう。\n" +
      "1手ごとに「ねこを 1マス 歩かせる」か「マスを 1枚 スライドする」を えらぶよ。1手ごとに スライムが 近づいてくるから 気をつけて!\n" +
      "盤は 5×5 → 7×7 → 9×9 と だんだん 大きくなるよ。",
    emoji: "🏠", color: "#ffb347",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "CatsWayHome2.apk",
    youtube: "https://youtube.com/shorts/KI4bfEap1yA",
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "ねこが 歩く" },
        { key: "クリック", action: "マスを 空き枠へ スライド" },
        { key: "Enter / Space", action: "つぎへ" },
        { key: "R", action: "やり直し" },
        { key: "ESC", action: "えらんだマスを 取り消す" },
      ],
      touch: [
        { key: "タップ", action: "マスを えらんで 動かす" },
        { key: "▲▼◀▶", action: "ねこが 歩く" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/10/27",
  },
  {
    id: "迷子ペンギン",
    title: "Little Lost Penguin",
    icon: "LittleLostPenguin_icon.jpg",
    seo: {
      title: "「Little Lost Penguin」 流氷をジャンプして家に帰る迷子ペンギンの無料アクションゲーム",
      description: "迷子のペンギンを、流れる氷をジャンプで渡っておうちの氷山まで帰そう。重さで割れる氷、キツネやセイウチ、シロクマに注意。助けてくれるアザラシも。全10ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "流れる 氷を ジャンプして おうちへ 帰ろう!",
    description:
      "迷子に なった ペンギンを、北の「おうちの 氷山」まで 帰して あげよう!\n" +
      "海を 流れる 氷を ジャンプで わたって いくけど、氷には 重さの 限界が あって、乗りすぎると 割れちゃう。\n" +
      "キツネの いたずら、セイウチの 大波、シロクマの 重さ… でも アザラシは ピンチを 助けてくれる 味方だよ。迷子1〜10 の 全10ステージ!",
    emoji: "🐧", color: "#7ec8e3",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "LittleLostPenguin.apk",
    youtube: "https://youtube.com/shorts/pB1l--dGgDQ",
    controls: {
      pc: [
        { key: "マウスを うごかす", action: "ジャンプ先を ねらう(とどかない場所は 赤)" },
        { key: "クリック", action: "ジャンプ" },
        { key: "やめる", action: "タイトルに もどる" },
      ],
      touch: [
        { key: "タッチしたまま うごかす", action: "ジャンプ先を ねらう" },
        { key: "はなす", action: "ジャンプ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "ColorColor",
    title: "colorcolor",
    icon: "colorcolor_icon.jpg",
    seo: {
      title: "線を引いて色を広げるパズル「colorcolor」 無料の色ぬり陣取りゲーム",
      description: "盤面に線を引いて、マスを自分の色に染めていく無料のパズルゲーム。色には強さの順番があり、変わったマスがとなりの色を食べて連鎖！10本の線でどれだけ青を増やせるか、ランキングに挑戦。PC・スマホのブラウザで遊べます。",
    },
    category: "play",
    tagline: "線を 引いて、マスを 自分の 色に 染めよう!",
    description:
      "盤面を おして ドラッグすると、5マスの 線が 引けるよ。線が ふれた マスは 色が かわる!\n" +
      "色には 強さの じゅんばん(黄 ▶ 青 ▶ 緑 ▶ 赤 ▶ 黄)が あって、かわった マスが となりの 色を 食べて 連鎖するよ(3連鎖まで)。\n" +
      "線は 10本。青の マスを どれだけ ふやせるかな?同じ マス数なら タイムが はやい ほうが 上の ランキングに チャレンジ!",
    emoji: "🎨", color: "#ffd166",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "ColorColor.apk",
    youtube: "https://youtube.com/shorts/hLyDmrknhoI",
    controls: {
      pc: [
        { key: "ドラッグ", action: "線の 向きを きめる(予想が 出る)→ はなして 線を 引く" },
        { key: "Shift", action: "向きを 15° ごとに そろえる" },
        { key: "右クリック / Esc", action: "線を やめる" },
        { key: "Enter", action: "ランキングの 名前を 登録" },
      ],
      touch: [
        { key: "ドラッグ", action: "線の 向きを きめる → はなして 線を 引く" },
        { key: "短く タップ", action: "線を やめる" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "ClimbClimb",
    title: "ClimbClimb",
    icon: "ClimbClimb_Icon_t.png",
    seo: {
      title: "岩山クライミングゲーム「ClimbClimb」 手足を動かして頂上を目指す無料ゲーム",
      description: "赤・黄・緑・青の突起をえらび、左手・右手・左足・右足を1つずつ動かして岩山の頂上を目指すクライミングゲーム。色の点数は毎回かわる！消える突起や雪山、反り返った壁など全10ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "手と 足を 1つずつ うごかして 岩山の 頂上へ!",
    description:
      "突起(赤・黄・緑・青)を えらんで、左手・右手・左足・右足の ボタンで その部位を 付けよう。頂上まで 登れば クリア!\n" +
      "色の 点数(+1 / 0 / -1 / -5)は 毎回 かわるよ。とどかないと -1、合計 -7 で ゲームオーバー。\n" +
      "消える 突起、くずれる 雪、反り返った 壁… 全10ステージ。ゴールの あとは 登りかたの リプレイも 見られるよ!",
    emoji: "🧗", color: "#e07a5f",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "ClimbClimb.apk",
    youtube: "https://youtube.com/shorts/tluLqgayFfw",
    controls: {
      pc: [
        { key: "クリック", action: "突起を えらぶ" },
        { key: "Q / E / Z / C", action: "左手 / 右手 / 左足 / 右足 を 付ける(ボタンでも OK)" },
        { key: "ホイール / W・S / ドラッグ", action: "上下を 見わたす" },
        { key: "V", action: "カメラを かえる(引き・上から・透明・全体)" },
        { key: "A / D", action: "スタート位置を うごかす(さいしょの 1手まで)" },
        { key: "Enter / Space", action: "スタート" },
      ],
      touch: [
        { key: "タップ", action: "突起を えらぶ / ボタンを おす" },
        { key: "手足ボタン", action: "えらんだ 突起に その部位を 付ける" },
        { key: "上下に ドラッグ", action: "上下を 見わたす" },
        { key: "ピンチ", action: "全体ビューを ズーム" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/14",
  },
  {
    id: "DonguriSoudatsu",
    title: "どんぐり争奪戦",
    icon: "Donguri_icon.png",
    seo: {
      title: "3Dアクションゲーム「どんぐり争奪戦」 リスからどんぐりを取り返す無料ゲーム",
      description: "クマタが大きなかごでリスをつかまえて、どんぐりを取り返す3Dアクションゲーム。どんぐりを持ったリスをねらおう！持っていないリスにかぶせるとかまれるよ。落ち葉にもぐったリスにも注意。全5ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "大きな かごで リスを つかまえて どんぐりを 取り返せ!",
    description:
      "森の 広場で リスたちが どんぐりを 巣へ 運んでいく! クマタが 大きな かごを かぶせて 取り返そう。\n" +
      "どんぐりを 持った リスに かぶせると 取り返せる。でも 持っていない リスに かぶせると かまれて -1…\n" +
      "落ち葉の モコモコは もぐった リス! 巣に どんぐりが たまると ゲームオーバー。全5ステージ。",
    emoji: "🌰", color: "#b5733a",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "DonguriSoudatsu.apk",
    youtube: "https://youtube.com/shorts/FkTmX9sAdtg",
    controls: {
      pc: [
        { key: "WASD / 矢印キー / ドラッグ", action: "クマタを うごかす" },
        { key: "スペース / 右クリック", action: "かごを かぶせる" },
      ],
      touch: [
        { key: "画面を なぞる", action: "クマタを うごかす(スティック)" },
        { key: "かぶせる ボタン", action: "かごを かぶせる" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/19",
  },
  {
    id: "GearBall",
    title: "ころころギア工場",
    icon: "GearBall_icon_t.png",
    seo: {
      title: "歯車パズルゲーム「ころころギア工場」 ギアを組んでボールを箱に入れる無料ゲーム",
      description: "ふしぎなおもちゃ工場で、歯車を穴に置いてかみ合わせ、落ちてくる玉を正しい箱へ運ぶ物理パズル。動力の歯車から白い歯車へ回転を伝えよう。かみ合った歯車は反対向きに回る！全25ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "歯車を かみ合わせて 玉を 箱まで 運ぼう!",
    description:
      "ふしぎな おもちゃ工場へ ようこそ! 歯車を 穴に 置いて、落ちてくる 玉を 箱まで 運ぶ 物理パズル。\n" +
      "動力の 赤・青の 歯車に 白い 歯車を かみ合わせると 回りだす。かみ合った 歯車は 反対向きに 回るよ。\n" +
      "玉は 箱の 前の 絵と 同じ 箱へ! 少ない ポイントで クリアするほど ★が ふえる。全25ステージ。",
    emoji: "⚙️", color: "#e5533d",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "GearBall.apk",
    youtube: "https://youtube.com/shorts/CwalSCZu4Mg",
    controls: {
      pc: [
        { key: "ドラッグ", action: "歯車を 穴に 置く / 置いた 歯車を 動かす" },
        { key: "右の パネルへ ドラッグ", action: "歯車を はずす" },
        { key: "スタート", action: "玉を 落とす" },
      ],
      touch: [
        { key: "ドラッグ / えらんで タップ", action: "歯車を 穴に 置く" },
        { key: "パネルへ ドラッグ", action: "歯車を はずす" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/19",
  },
  {
    id: "Sensuikan",
    title: "潜水艦 vs 大艦隊",
    icon: "Sensuikan_icon2.png",
    seo: {
      title: "推理ゲーム「潜水艦 vs 大艦隊」 見えない敵艦隊を魚雷で撃沈する無料ゲーム",
      description: "見えない敵艦隊の位置を推理して、潜水艦から魚雷を撃ちこむ作戦ゲーム。敵は毎ターン動き、フェイントもしかけてくる！命中の青いマスから向きと動きを読もう。15×15と21×21、各10面。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "見えない 敵艦隊を 推理して、魚雷で 撃沈せよ!",
    description:
      "海の 下は 見えない! 潜水艦の 艦長になって、敵艦隊が いそうな マスに 魚雷を 撃ちこもう。\n" +
      "命中した マスは 青く 光るよ。敵は 毎ターン 1マス 動いたり 向きを かえたり、フェイントも してくる。\n" +
      "敵艦が 潜水艦の 列まで 来たら ゲームオーバー! 15×15(ふつう)と 21×21(むずかしい)、各10面。さいごは リプレイで 敵の 動きが 見られるよ。",
    emoji: "🚢", color: "#2a6fb8",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg"],
    apk: APK_RELEASE + "Sensuikan.apk",
    youtube: "https://youtube.com/shorts/xhCfV9N3XAU",
    controls: {
      pc: [
        { key: "クリック", action: "魚雷を 撃つ マスを えらぶ" },
        { key: "Enter / Space / 発射!", action: "魚雷を 発射" },
        { key: "選択クリア", action: "えらんだ マスを ぜんぶ 取り消す" },
        { key: "印", action: "撃った 印を ぜんぶ / 最近3回 で 切りかえ" },
      ],
      touch: [
        { key: "タップ", action: "魚雷を 撃つ マスを えらぶ" },
        { key: "発射! ボタン", action: "魚雷を 発射" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/19",
  },
  {
    id: "KumataCook",
    title: "クマタのお料理屋さん",
    icon: "KumataCook_icon.png",
    seo: {
      title: "料理ゲーム「クマタのお料理屋さん」 食材と調理方法をえらんで料理を作る無料ゲーム",
      description: "冷蔵庫から食材をえらび、切る・焼く・煮る・揚げるなど11の調理方法と時間を考えて、注文どおりの料理を作るゲーム。目玉焼きからカツ丼まで全50品、初級・中級・上級。模範解答も見られます。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "家庭科",
    tagline: "食材と 調理方法を えらんで、注文の 料理を 作ろう!",
    description:
      "小さな クマタが コックさんに! 店長の ねこの 注文(お題)に あわせて 料理を 作ろう。\n" +
      "大きな 冷蔵庫を あけて 食材を えらび、台の 上で 切る・混ぜる・焼く・煮る・揚げる… 11の 調理方法と 時間を 考えて「完成!」。\n" +
      "食材・工程・順番・時間で 採点、70点 以上で 合格。初級・中級・上級 全50品、できなかったら 模範解答も 見られるよ。",
    emoji: "🍳", color: "#e8a24a",
    apk: APK_RELEASE + "KumataCook.apk",
    youtube: "https://youtube.com/shorts/2UbcZgOz2sc",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "冷蔵庫 → 食材を クリック", action: "つかう 食材を えらぶ(ドラッグ / ホイールで 上下)" },
        { key: "台の 食材 → 調理ボタン", action: "えらんだ 食材を 切る・焼く・煮る など" },
        { key: "完成!", action: "料理を 出して 採点" },
        { key: "ヒント / やり直し", action: "こまったときに" },
      ],
      touch: [
        { key: "タップ", action: "食材を えらぶ / ボタンを おす" },
        { key: "上下に ドラッグ", action: "冷蔵庫の 中を 見る" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/12/09",
  },
  {
    id: "GearGear3D",
    title: "ころころ工場3D",
    icon: "GearGear3D_icon_t.png",
    seo: {
      title: "立体パズルゲーム「ころころ工場3D」 ブロックを組んで玉を箱に入れる無料ゲーム",
      description: "おもちゃ工場の立体パズル。立方体・三角柱・円柱・球・三角錐・直方体のブロックを3Dの枠の中に置いて、上から落ちてくる玉を同じ色の箱へ運ぼう。ビー玉・テニスボール・鉄の玉で転がり方がちがう！初級から超上級まで全60ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "ブロックを 組み立てて、玉を 箱まで ころがそう!",
    description:
      "おもちゃ工場の 立体パズル! 3Dの わくの 中に ブロックを 置いて、上の じょうごから 落ちてくる 玉を 同じ色の 箱へ 運ぼう。\n" +
      "立方体・三角柱・円柱・球・三角錐・直方体… ブロックは 移動・回転が できるよ。ビー玉・よくはねる テニスボール・おもい 鉄の玉で ころがり方が ちがう!\n" +
      "カメラを まわして 上から 横から 考えよう。少ない ブロックで クリアすると ★3つ。初級〜超上級 全60ステージ。",
    emoji: "🧱", color: "#3d8be5",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    apk: APK_RELEASE + "GearGear3D.apk",
    youtube: "https://youtube.com/shorts/iXDpQw2ehDY",
    controls: {
      pc: [
        { key: "左の ブロック → 置く場所を クリック", action: "ブロックを 置く(「置く高さ」で 段を えらぶ)" },
        { key: "ブロックを クリック", action: "移動・回転・消す の ボタンを 出す(もう一度 クリックで 決定)" },
        { key: "矢印を クリック", action: "1マス 移動 / 90度 回転" },
        { key: "ドラッグ / ホイール", action: "カメラを まわす / 近づける" },
        { key: "スタート", action: "玉を 落とす" },
      ],
      touch: [
        { key: "タップ", action: "ブロックを えらぶ・置く / 矢印を おす" },
        { key: "ドラッグ", action: "カメラを まわす" },
        { key: "2本指で ひろげる", action: "カメラを 近づける" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/23",
  },
  {
    id: "KumataPenki",
    title: "クマタのペンキ屋さん",
    icon: "KumataPenki_icon2.png",
    seo: {
      title: "色づくりゲーム「クマタのペンキ屋さん」 R・G・Bでお題の色を作る無料ゲーム",
      description: "2秒だけ見えるお題の色をおぼえて、R（赤）・G（緑）・B（青）のバーで同じ色を作るゲーム。ぴったりなら100点！光の三原色のしくみが遊びながらわかります。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "美術",
    tagline: "お題の 色を おぼえて、R・G・B で 作ろう!",
    description:
      "ペンキ屋さんの クマタと いっしょに 色づくりに チャレンジ! お題の 色が 見えるのは たったの 2秒。\n" +
      "しっかり おぼえたら R(赤)→G(緑)→B(青)の じゅんに バーを うごかして、同じ 色を 作ろう。バーを うごかすと クマタが ペンキで ぬってくれるよ。\n" +
      "ぴったりなら 100点! 光の 三原色の しくみが、遊びながら わかります。",
    emoji: "🎨", color: "#e84a6a",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    apk: APK_RELEASE + "KumataPenki.apk",
    youtube: "https://youtube.com/shorts/eLw7TqeQ_fw",
    controls: {
      pc: [
        { key: "スタート", action: "お題の 色が 2秒 出るので おぼえる" },
        { key: "R・G・B の バーを ドラッグ", action: "色を かえる(白から スタート)" },
        { key: "決定", action: "その色を きめて 次へ(R → G → B)" },
        { key: "もう一度", action: "次の お題へ" },
      ],
      touch: [
        { key: "バーを ドラッグ", action: "色を かえる" },
        { key: "決定を タップ", action: "次の 色へ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/23",
  },
  {
    id: "KumataMokei",
    title: "クマタの模型屋さん",
    icon: "KumataMokei_icon2.png",
    seo: {
      title: "3Dモデリング「クマタの模型屋さん」 ブロックを組み合わせて模型を作る無料ゲーム",
      description: "球・直方体・円柱・円錐・ドーナツなど10種類のブロックを組み合わせて模型を作る3Dゲーム。お客さんの注文どおりに作って100点満点で採点。大きさは1mmきざみ、回転は15°きざみ。自由制作の作品はSTL・OBJ・GLBで書き出して3Dプリンターにも。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "図工",
    tagline: "ブロックを 組み合わせて 模型を 作ろう!",
    description:
      "クマタの 模型屋さんには お客さんから 注文が とどくよ。雪だるま・ロケット・灯台・お城…全12注文。\n" +
      "球・直方体・立方体・板・三角錐・三角柱・円柱・半球・円錐・ドーナツの 10種類の ブロックを 置いて、大きさは 1mm きざみ、回転は 15° きざみで 合わせよう。球は 中心から 半径を ひっぱると 大きくなる!\n" +
      "お手本と 組み立て工程は 見たいときだけ 見られるよ。できあがったら 種類・大きさ・場所・向き・くっつき方で 100点満点の 採点。\n" +
      "自由制作では すきな 模型を 作って 保存。STL・OBJ・GLB・JSON で 書き出せるので 3Dプリンターや 3Dソフトでも つかえるよ。",
    emoji: "🧱", color: "#3f7fd8",
    apk: APK_RELEASE + "KumataMokei.apk",
    youtube: "https://youtube.com/shorts/FL2brALLkVo",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "左の ブロック → 台を クリック", action: "ブロックを 置く(面に くっつく)" },
        { key: "ブロックを クリック / ドラッグ", action: "えらぶ / 動かす(同じ所を もう一度で 奥の ブロック)" },
        { key: "移動・回転・大きさ", action: "矢印で 動かす・まるい矢印で 15°回す・玉を ひっぱって 大きさ" },
        { key: "何もない所を ドラッグ / ホイール", action: "見まわす / ズーム" },
        { key: "X / F / Ctrl+Z", action: "すかす / よる / もどす" },
      ],
      touch: [
        { key: "ブロック → 台を タップ", action: "ブロックを 置く" },
        { key: "ブロックを タップ / ドラッグ", action: "えらぶ / 動かす" },
        { key: "矢印・まるい矢印・玉", action: "動かす・15°回す・大きさ" },
        { key: "カメラの ボタン", action: "見まわす・ズーム・真上・すかす・よる" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/29",
  },
  {
    id: "Sensuikan3D",
    webgl: "https://kumatas.github.io/kumataworld-games/Sensuikan3D/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "潜水艦 vs 大艦隊 3D",
    icon: "Sensuikan3D_icon_t.png",
    seo: {
      title: "3D作戦ゲーム「潜水艦 vs 大艦隊 3D」 見えない敵艦隊から浮島を守る無料ゲーム",
      description: "潜水艦の艦長になって、見えない敵艦隊に魚雷を撃ちこむ3D作戦ゲーム。敵のミサイルが来たら海の中で前進・旋回・浮上・潜航してよけろ！空母は艦載機、戦艦は巡洋艦をしたがえてせまってくる。上陸されたら要塞が陥落！11面からは高速の小型艦とクラスター爆弾も登場。全20面、リプレイつき。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "海の 中から 魚雷を 撃って、浮島を 守りぬけ!",
    description:
      "「潜水艦 vs 大艦隊」が 3D に なった! 見えない 敵艦隊が 中央の 浮島へ せまってくる。海面を 上から 見て、敵が いそうな マスに 魚雷を 撃ちこもう。\n" +
      "敵の ミサイルは 海の 中で うける! 3マスの 潜水艦を 前進・旋回・浮上・潜航させて よけろ。どこに 来るかは 着弾するまで わからない…\n" +
      "空母は 艦載機、戦艦は 巡洋艦を したがえて 艦隊を 組む。魚雷を いろんな 向きに 撃つと 航跡で 位置が ばれるぞ! 11面からは 高速の 小型艦と 3つに 分かれる クラスター爆弾も 登場! 全20面、さいごは リプレイで 敵の 動きが 見られるよ。",
    emoji: "🌊", color: "#1f5fa8",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg", "ss7.jpg"],
    apk: APK_RELEASE + "Sensuikan3D.apk",
    youtube: "https://youtube.com/shorts/W6PB_GP1m44",
    controls: {
      pc: [
        { key: "マスを クリック", action: "魚雷を 撃つ マスを えらぶ → 魚雷発射" },
        { key: "前進・後退・旋回・浮上・潜航・その場", action: "ミサイルを よける 動きを えらぶ → 決定" },
        { key: "海の中の 点を クリック", action: "動く 先を えらぶ" },
        { key: "ドラッグ / ホイール", action: "海の中の 視点を まわす / 近づける" },
      ],
      touch: [
        { key: "タップ", action: "マスを えらぶ / ボタンを おす" },
        { key: "ドラッグ", action: "海の中の 視点を まわす" },
      ],
    },
    age: "小学校高学年〜", players: "1人", updated: "2026/11/29",
  },
  {
    id: "KumataShuri",
    title: "クマタの修理屋さん",
    icon: "KumataShuri_icon2.png",
    seo: {
      title: "3Dパズル「クマタの修理屋さん」 割れた茶わん・花びん・つぼを組み立てて直す無料ゲーム",
      description: "割れた陶磁器を3Dパズルのように組み立てて直すゲーム。破片を回転リングで45°ずつ回して向きを合わせ、柄や割れ口をヒントに正しい場所へ。最後は金つぎで仕上げ！茶わん・花びん・つぼの全30品。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "割れた うつわを パズルのように 直そう!",
    description:
      "小さな クマタは 器の 修理屋さん。お客さんが 割れた 茶わんや 花びん、つぼを 持ってくるよ。\n" +
      "破片を クリックすると 回転リングが 出るので、なぞって 45°ずつ 回して 向きを 合わせよう。柄の つながりや 割れ口の 形が ヒント!\n" +
      "向きが 合った 破片を 器の 欠けた 場所へ 持っていき、緑に 光ったら くっつく。さいごは 金つぎで キラキラに しあげ! 初級(茶わん)・中級(花びん)・上級(つぼ) 全30品。",
    emoji: "🏺", color: "#c8962a",
    apk: APK_RELEASE + "KumataShuri.apk",
    youtube: "https://youtube.com/shorts/CNSp709Na6c",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg", "ss7.jpg"],
    controls: {
      pc: [
        { key: "破片を クリック", action: "回転リング(赤・緑・青)を 出す" },
        { key: "リングを なぞる / 矢印を クリック", action: "その 向きに 45°ずつ 回す" },
        { key: "破片を ドラッグ", action: "クマタが 運ぶ。器の 上で 緑に 光ったら はなす" },
        { key: "うしろを ドラッグ / ホイール", action: "見まわす / ズーム" },
        { key: "見本(−5点) / おわる", action: "割れる前の すがたを 見る / 修理を おわる" },
      ],
      touch: [
        { key: "破片を タップ", action: "回転リングを 出す" },
        { key: "リングを なぞる", action: "45°ずつ 回す" },
        { key: "破片を ドラッグ", action: "器へ 運ぶ(緑に 光ったら はなす)" },
        { key: "◀ ▶ ＋ −", action: "見まわす・ズーム" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/11/29",
  },
  {
    id: "Katazuke",
    title: "クマタのお片付け",
    icon: "Katazuke_icon2.png",
    seo: {
      title: "3Dお片づけパズル「クマタのお片付け」 積み木を透明な箱にすきまなく詰める無料ゲーム",
      description: "いろいろな形の積み木を透明な箱にすきまなく片づける3Dパズル。ブロックは3DCADのように矢印で移動・回転、手をはなすと重力で落ちて止まる本物の積み木感。三角柱・円柱・球・円錐・コップやリングの空洞も使って収納率を上げよう。四角・三角・六角・円筒の箱、全30ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "積み木を 箱に すきまなく しまおう!",
    description:
      "クマタと いっしょに お片づけ! 机の上に ちらばった 積み木を、透明な 箱に できるだけ たくさん しまう 3Dパズル。\n" +
      "ブロックを つかむと 時間が 止まり、矢印で 移動・回転。手を はなすと 本物の 積み木のように 重力で 落ちて 止まるよ。箱の ふちから はみ出したら NG!\n" +
      "四角・三角・六角・円筒の 箱に、三角柱・円柱・球・円錐・コップや リングの 空洞も 使って 収納率アップ。収納率で ★3つ。\n" +
      "パズル名人では とんがり3つで 立方体、コップの 中に コップ、リングに 棒を 通す… ちがう形の 組み合わせを 見つけよう! 全30ステージ。",
    emoji: "📦", color: "#3f8fe0",
    apk: APK_RELEASE + "Katazuke.apk",
    youtube: "https://youtube.com/shorts/u6wv02r2IP8",
    screenshots: ["ss1b.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg", "ss7.jpg"],
    controls: {
      pc: [
        { key: "ブロックを クリック", action: "つかむ(時間が 止まる)" },
        { key: "矢印を クリック", action: "1きざみ 移動 / 90度 回転" },
        { key: "もう一度 クリック / スペース", action: "ここに置く → 重力で 落ちる" },
        { key: "ブロックを ドラッグ", action: "箱の 上へ 運んで はなすと 落ちる(ホイールで 回す)" },
        { key: "ドラッグ / ホイール", action: "カメラを まわす / 近づける" },
        { key: "もどす(Ctrl+Z) / 全部 台へ", action: "1つ前に もどす / 仕切り直し" },
      ],
      touch: [
        { key: "タップ", action: "ブロックを つかむ / 矢印を おす" },
        { key: "ブロックを ドラッグ", action: "箱へ 運んで 落とす" },
        { key: "空いている所を ドラッグ", action: "カメラを まわす" },
        { key: "2本指で ひろげる", action: "カメラを 近づける" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/11/29",
  },
  {
    id: "PuniPuni",
    title: "ぷにぷにの冒険",
    icon: "PuniPuni_icon.png",
    seo: {
      title: "横スクロールアクション「ぷにぷにの冒険」 クラゲが触手でんげきで海の底を大冒険する無料ゲーム",
      description: "クラゲのぷにぷにが主人公の横スクロールアクション。触手をのばして敵や泡玉にでんげき、ジャンプ中にもう一度でふわふわただよう。岩をからだにとりこんでガード、ボスの大ガニは岩で受けとめてひっくり返そう。サンゴの森から暗黒の海底城まで全7面、ボスをたおすたびに新しい力がふえる。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "クラゲの ぷにぷにが 海の底を 大冒険!",
    description:
      "「ひかりの貝」を 取りもどすため、クラゲの ぷにぷにが 海の底へ 出発!\n" +
      "触手を のばして 敵や 泡玉に でんげき。ジャンプ中に もう一度 ジャンプすると ふわふわ ただよえるよ。岩を からだに とりこむと こうげきを ガード!\n" +
      "各面の さいごには ボスが まっていて、たおすたびに 発光・岩投げ・ジェット泳ぎ・ため電撃・泡バリア・光の触手と 新しい 力が ふえていく。\n" +
      "サンゴの森・岩場の海・海藻の迷路・沈没船の海・深海の谷・海底火山・暗黒の海底城の 全7面。",
    emoji: "🪼", color: "#3aa7e0",
    apk: APK_RELEASE + "PuniPuni.apk",
    youtube: "https://youtube.com/shorts/cnthbyJkYv8",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "A / D(← →)", action: "あるく(Shift で はしる)" },
        { key: "W(↑)", action: "ジャンプ / ジャンプ中に もう一度で ただよう" },
        { key: "スペース / クリック", action: "触手で でんげき(長押しで ため電撃)" },
        { key: "Q", action: "はう / ただよう 切りかえ" },
        { key: "E / R / F", action: "岩を とりこむ / 岩を 投げる / ジェット" },
        { key: "Esc / P", action: "ポーズ" },
      ],
      touch: [
        { key: "画面の ボタン", action: "移動・ジャンプ・でんげき・岩・ジェット" },
        { key: "タップ", action: "その場所へ 触手で でんげき" },
      ],
    },
    age: "小学校低学年〜", players: "1人", updated: "2026/12/01",
  },
  {
    id: "MofuMofuShogi",
    title: "もふもふ将棋",
    icon: "MofuMofuShogi_icon.png",
    seo: {
      title: "3D将棋ゲーム「もふもふ将棋」 もふもふどうぶつの駒でAIと対局できる無料ゲーム",
      description: "ライオン・龍・トラ・ゴリラ・オオカミ・ウサギ・ハヤブサ・ペンギンが駒になった本格9×9将棋。駒を動かすと3Dのどうぶつが飛び出して、かぶりつき・パンチ・つつき・飛び乗りで駒を取る。AIはレベル1〜5、待った・プレビュー再生つき。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "もふもふ どうぶつの 駒で 本格将棋!",
    description:
      "もふもふの どうぶつたちが 駒に なった、本格 9×9 将棋!\n" +
      "駒を 動かすと、中から 3Dの どうぶつが ポンッと 飛び出して 目的の マスへ。ライオン・トラ・オオカミは かぶりつき、ゴリラは パンチ、ハヤブサと ペンギンは くちばしで つつき、ウサギは 相手に 飛び乗って 駒を 取るよ。\n" +
      "持ち駒を 打つと 煙の中から どうぶつが 登場。成ると 王冠を かぶって パワーアップ!\n" +
      "対戦相手は AI。レベル1(駒の 動かし方を おぼえたい 人)から レベル5(しっかり 読む 強い AI)まで。待った・プレビュー(最初から 再生)・演出の 速さ ×1〜×3 つき。\n" +
      "王=ライオン 飛=龍 角=トラ 金=ゴリラ 銀=オオカミ 桂=ウサギ 香=ハヤブサ 歩=ペンギン\n" +
      "BGM：こんとどうふぇ HiLi",
    emoji: "🦁", color: "#e8a24a",
    apk: APK_RELEASE + "MofuMofuShogi.apk",
    youtube: "https://youtube.com/shorts/iSnjCtJjEmw",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "駒を えらぶ → 光った マスを クリックで 動かす" },
        { key: "駒台の 駒", action: "クリック → マスを クリックで 打つ" },
        { key: "成る / 成らない", action: "成れる ときに えらぶ" },
        { key: "画面の ボタン", action: "プレビュー・待った・投了・やめる・速さ ×1〜×3" },
      ],
      touch: [
        { key: "タップ", action: "駒を えらぶ → 光った マスを タップで 動かす / 駒台の 駒で 打つ" },
        { key: "画面の ボタン", action: "プレビュー・待った・投了・やめる・速さ ×1〜×3" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/02",
  },
  {
    id: "KumataSuiro",
    title: "クマタの水路造り",
    icon: "KumataSuiro_icon.png",
    seo: {
      title: "3D水路パズル「クマタの水路造り」 ブロックを動かして水をゴールへ導く無料ゲーム",
      description: "草ブロックを動かして水の通り道を作り、水源からあふれる水をゴールの旗まで導く3Dパズル。水は高いところから低いところへ流れ、段差で滝になったり、くぼみにたまったり。水が流れている間もブロックは動かせる。結果画面で水漏れ・水たまりの場所がわかる。初級・中級・上級の全30ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "ブロックを 動かして 水を ゴールへ みちびこう!",
    description:
      "クマタと いっしょに 水路を 造ろう! 草ブロックを 動かして 水の 通り道を 作り、水源から あふれ出す 水を ゴールの 旗まで みちびく 3Dパズル。\n" +
      "水は 高い ところから 低い ところへ 流れるよ。段差で 滝に なったり、くぼみに たまったり、ふちから こぼれたり…。\n" +
      "はじめに 動かせる マス数は ステージごとに 決まっていて、使いきると 水が 流れ出す。流れている 間も ブロックは 自由に 動かせるから、こぼれそうな ところを すばやく ふさごう!\n" +
      "ゴールに 届いた 水の 量で ★3つ。結果画面では どこから 水漏れしたか、どこに 水たまりが できたかが 盤の 上に 出るよ。初級・中級・上級 あわせて 30 ステージ。\n" +
      "音楽：魔王魂",
    emoji: "💧", color: "#3a9ae8",
    apk: APK_RELEASE + "KumataSuiro.apk",
    youtube: "https://youtube.com/shorts/UKF5wG9-Ygg",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "草ブロックを えらぶ" },
        { key: "矢印 / ← → ↑ ↓ / WASD", action: "1マス 動かす (赤=左右 青=前後)" },
        { key: "Q / E", action: "上 / 下に 動かす (緑の 矢印)" },
        { key: "Enter / Space", action: "水を 流す" },
        { key: "Z", action: "1手 もどす (水を 流す 前)" },
        { key: "ドラッグ・ホイール", action: "視点を 回す・ズーム" },
      ],
      touch: [
        { key: "タップ", action: "草ブロックを えらぶ" },
        { key: "右下の 矢印ボタン", action: "1マス 動かす (上へ / 下へ も)" },
        { key: "ドラッグ・ピンチ", action: "視点を 回す・ズーム" },
        { key: "画面の ボタン", action: "水を 流す・1手 もどす・はやさ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/05",
  },
  {
    id: "KumataEigo",
    title: "クマタの英語塾",
    icon: "KumataEigo_icon.png",
    seo: {
      title: "英単語ブロック崩し「クマタの英語塾」 中学・高校・TOEICの英単語6000語を覚える無料ゲーム",
      description: "ボールを当てると1文字ずつ見える英単語ブロックを、英語と日本語の組み合わせでつないで消していくブロック崩し。クマタが操縦する戦闘機で迷宮を進み、砲台やドローンはビームで撃破、区切りのレベルではボスと対決。中学1800語・高校2200語・TOEIC2000語、全150面6000語。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "英語",
    tagline: "ボールで 文字を あばいて、英語と 日本語を つなげ!",
    description:
      "クマタが 操縦する 戦闘機で、英単語ブロックの 迷宮を 進め! ブロックは はじめ「？」で かくれていて、ボールを 当てるたびに 1文字ずつ 正体が あらわれるよ。\n" +
      "英語ブロック（水色の わく）と 日本語ブロック（オレンジの わく）を えらんで、正しく つなげば 2つとも 消えて 道が ひらける。まちがえると 文字が かくれた 状態に もどるので 注意! 正解すると 英単語を 英語で 読み上げて くれるよ（ON/OFF できる）。\n" +
      "青ブロックで ボールが ふえる、黄緑で ボールが 速く なる、赤は 好きな 場所に 置ける 反射板。落ちた ボールは キャッチャーに つかまるので ビームで 取りかえそう。砲台や ドローンも ビームで こわせる。\n" +
      "区切りの レベルには ボスが 登場! ボスの 体の 英単語パーツを 日本語と つないで こわし、ひらいた コアに とどめを さそう。\n" +
      "中学 1800語・高校 2200語・TOEIC 2000語、全150面 6000語。どのコースも レベル1から すぐ 遊べて、クリア後は その面の 単語一覧で ふり返れるよ。\n" +
      "音楽：魔王魂",
    emoji: "🔤", color: "#2f8fe0",
    apk: APK_RELEASE + "KumataEigo.apk",
    youtube: "https://youtube.com/shorts/iHQqcOFjzR4",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "WASD / 矢印", action: "移動" },
        { key: "Shift / X / 右クリック", action: "ボール発射" },
        { key: "Space", action: "ビーム（敵を うつ）" },
        { key: "クリック", action: "ブロックを えらぶ（英語↔日本語）" },
        { key: "Tab → Enter", action: "キーボードで ブロックを えらぶ" },
        { key: "Esc / P", action: "一時停止" },
      ],
      touch: [
        { key: "◀ ▶ ▲ ▼ ボタン", action: "移動" },
        { key: "「ボール」ボタン", action: "ボール発射" },
        { key: "「ビーム」ボタン", action: "ビーム（敵を うつ）" },
        { key: "ブロックを タップ", action: "えらぶ（英語↔日本語）" },
      ],
    },
    age: "中学生〜", players: "1人", updated: "2026/12/05",
  },
  {
    id: "KumataShokuju",
    title: "クマタの植樹",
    icon: "KumataShokuju_icon.png",
    seo: {
      title: "森づくり戦略ゲーム「クマタの植樹 〜増殖する森〜」 六角形パネルでAIと森を育てて競う無料ゲーム",
      description: "6つの三角形に木が生えた六角形パネルを動かして、AIより大きな森を育てる戦略ゲーム。木同士の相性で成長が2倍になったり止まったり、同じ種類がかたまると病気が広がり、冬には枯れることも。はじまりの季節はルーレットで決定。AIの強さ3段階。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "六角形の パネルを 動かして、AI より 大きな 森を 育てよう!",
    description:
      "クマタと いっしょに 森を 育てよう! 六角形の パネルは 6つの 三角形の 区画に 分かれていて、アカマツ・ハンノキ・クルミ・ヤナギ・シラカバ・コナラ の 木が 生えているよ。\n" +
      "あなた（青）と AI（赤）は 3枚ずつ パネルを 持ち、6枚は いつも 1つの 塊。毎ターン 自分の パネルを 1枚 動かす・回して、種を 1つ 植えられる。\n" +
      "となり合う 木には 相性が あって、◎ なら 成長 2倍、× だと 成長 ストップ! 相手の パネルに クルミを くっつけて 邪魔する ことも できる。\n" +
      "同じ 種類が かたまると 病気が 発生して、森が じわじわ 蝕まれていく… 冬は 守ってくれる 木が いないと 枯れて しまう ことも。\n" +
      "はじまりの 季節は ルーレットで 決定! 最後に 森ポイント（若木1・成木2・大木3）が 多い方の 勝ち。AI の 強さは 3段階、長さは 2〜4年。\n" +
      "音楽：魔王魂",
    emoji: "🌳", color: "#3f9a3a",
    apk: APK_RELEASE + "KumataShokuju.apk",
    youtube: "https://youtube.com/shorts/QmAoJHHvVwQ",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "自分の パネルを えらぶ → 光った マスへ 移動" },
        { key: "ホイール / 右クリック / Q・E", action: "パネルを 回す" },
        { key: "種ボタン → 空き区画", action: "種を 植える（1ターン 1つ）" },
        { key: "マウスを のせる", action: "木の くわしい 情報" },
        { key: "Enter / Space", action: "ターン終了" },
      ],
      touch: [
        { key: "タップ", action: "パネルを えらぶ → 光った マスへ 移動" },
        { key: "「左に回す / 右に回す」", action: "パネルを 回す" },
        { key: "種ボタン → 空き区画", action: "種を 植える" },
        { key: "区画を タップ", action: "木の くわしい 情報（右の パネル）" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/06",
  },
  {
    id: "JuushinBattle",
    title: "重心バトル",
    icon: "JuushinBattle_icon.png",
    seo: {
      title: "重りでボードを傾ける対戦ゲーム「重心バトル」 迷路ボードの玉を穴に落とす無料ゲーム",
      description: "支点の上の迷路ボードに重りを置いて重心を動かし、ボードを傾けて相手の玉を穴に落とす3D対戦ゲーム。X・Yの傾き予想、5ターンごとの穴シャッフル、先攻ルーレット。CPU(犬のポチ)と12ステージ、ふたり対戦も。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "重りで ボードを 傾けて、相手の 玉を 穴に 落とせ!",
    description:
      "クマタと 犬の ポチが、重りで 迷路ボードを 傾けて 戦う 対戦ゲーム! まん中の 支点で ささえられた ボードの 溝に、青の 玉と 赤の 玉が 5個ずつ。\n" +
      "ボードは 10個の なわばり迷路に 分かれていて、玉は それぞれ 自分の 迷路を ころころ さまよう。\n" +
      "自分の 番に できるのは 1回だけ。重い 重りを 置く・動かす・手もちに 戻す の どれか。重心の 位置と X・Y の 傾き予想を 見ながら 作戦を 立てよう。\n" +
      "「決定」で ボードが 重心の 方へ 傾いて（最大 30°、上級は 40°）、玉が 転がる! つるつる・ざらざらの 溝も あるよ。\n" +
      "5ターンごとに 穴の 位置が ぜんぶ シャッフル! 先攻は ルーレットで 決定。相手の 玉を ぜんぶ 落とせば かち。CPU（ポチ）と 12ステージ、ふたり対戦も。\n" +
      "音楽：魔王魂",
    emoji: "⚖️", color: "#e07a1a",
    apk: APK_RELEASE + "JuushinBattle.apk",
    youtube: "https://youtube.com/shorts/COsD4ReyByo",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "重りボタン → クリック", action: "重りを 置く" },
        { key: "ドラッグ", action: "置いた 自分の 重りを 動かす" },
        { key: "重りパネルの 上で はなす", action: "重りを 手もちに 戻す" },
        { key: "「決定」", action: "ボードが 傾いて 玉が 転がる" },
        { key: "右ドラッグ / ホイール", action: "ボードを 回す / ズーム" },
      ],
      touch: [
        { key: "重りボタン → タップ", action: "重りを 置く" },
        { key: "ドラッグ", action: "置いた 自分の 重りを 動かす" },
        { key: "重りパネルの 上で はなす", action: "重りを 手もちに 戻す" },
        { key: "「決定」", action: "ボードが 傾いて 玉が 転がる" },
        { key: "ドラッグ / 2本指", action: "ボードを 回す / ズーム" },
      ],
    },
    age: "小学生〜", players: "1〜2人", updated: "2026/12/08",
  },
  {
    id: "GearRensa",
    title: "ギア連鎖工場",
    icon: "GearRensa_icon_t.png",
    seo: {
      title: "ギアをつなぐ対戦パズル「ギア連鎖工場」 連鎖の多数決で指定ギアを取り合う無料ゲーム",
      description: "黒い動力ギアからギアをつないで、緑や紫の指定ギアを回す対戦パズル。15°ずつ噛み合う位置にピタッと吸着、連鎖に自分のギアが多い人が点をもらえる「連鎖の多数決」、紫は矢印の向き、先攻ルーレット。CPU3段階と全8ステージ、2人対戦も。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "ギアを つないで 指定ギアを 回せ! 連鎖の 多数決で 点を 取り合う 対戦パズル",
    description:
      "クマタ（赤）と イヌ工場長（青）が、ギア工場で 対決! 黒い 動力ギアから ギアを つなぐと、つながった ギアが ぜんぶ 回り出す。\n" +
      "ギアは 盤の どこにでも 置けて、ほかの ギアの 近くでは 噛み合う 位置（15°ずつ 24方向）に ピタッと 吸着。2つの ギアに 同時に 噛む「つなぎ位置」も あるよ。\n" +
      "緑や 紫の「指定ギア」が 回ったら「連鎖の 多数決」! 動力から 指定ギアまでの いちばん 短い 連鎖に、自分の ギアが 多い 人が 点を もらえる（同じ 数なら 回した 人）。\n" +
      "紫の 指定ギアは 回る 向きが 決まっていて、逆向きに 回すと 相手の 点に。「移動」で 自分の ギアを 動かして 相手の 連鎖を 止める ことも できる!\n" +
      "先攻は ルーレットで 決定。ギアを 全部 置くか 指定ギアが 全部 回ったら おしまい。CPU（3段階）と 全8ステージ、1台で 2人対戦も。\n" +
      "音楽：魔王魂",
    apk: APK_RELEASE + "GearRensa.apk",
    youtube: "https://youtube.com/shorts/i1oJx0395KM",
    emoji: "⚙️", color: "#c0392b",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "「＋追加」→ クリック", action: "置きたい 場所を えらぶ（予告が 出る）" },
        { key: "「OK」/ Enter / Space", action: "決定（同じ 場所を もう一度 クリックでも OK）" },
        { key: "「↔移動」→ 自分の ギア → 移動先", action: "ギアを 動かす" },
        { key: "右クリック / 「やめる」", action: "取り消し" },
        { key: "A / M / Esc", action: "追加 / 移動 / ステージ選択へ" },
      ],
      touch: [
        { key: "「＋追加」→ タップ", action: "置きたい 場所を えらぶ" },
        { key: "「OK」", action: "決定" },
        { key: "「↔移動」→ 自分の ギア → 移動先", action: "ギアを 動かす" },
        { key: "「やめる」/「パス」", action: "取り消し / 相手の 番へ" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1〜2人", updated: "2026/12/08",
  },
  {
    id: "KaitenMeiro",
    title: "クマタの回転迷路",
    icon: "KaitenMeiro_icon.png",
    seo: {
      title: "六角形の迷路パズル「クマタの回転迷路」 マスを回して入れかえて動物たちより先にゴールする無料ゲーム",
      description: "六角形のマスでできた迷路を回したり入れかえたりして、クマタを番号の順にゴールへ連れていくパズル。ライバルの動物たちもマスを動かしてクマタの道を切りにくる!敵がさわったマスは次のターンさわれない。カメ・ウサギ・キツネ・オオカミ、ワープや岩も登場。全25ステージ、最後は13×11の大迷路。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "六角形の マスを 回して 入れかえて、動物たちより 先に ゴールへ!",
    description:
      "六角形の マスで できた 迷路を 動かして、クマタを ゴールまで 連れていこう! マスには 溝が 描かれていて、クマタは 溝が つながっている かぎり 自動で 進むよ。\n" +
      "番号の マスを ①→②→③ の 順番に 通ってから 旗の ゴールへ。先の 番号に 入ったら アウト!\n" +
      "1ターンに できるのは、マスを 1つ 回すか、となりの マスと 入れかえるか、待つ だけ。そのあと クマタが 進み、敵が 1ぴきずつ マスを さわってから 進む。\n" +
      "敵は 自分の 道を つなぐ だけでなく、クマタの 道を 切りに くる! 敵が さわった マス（×）は 次の ターン さわれない。あなたが さわった マス（守）も 敵は さわれない。\n" +
      "カメ・ウサギ・キツネ・オオカミ で 進める 歩数が ちがう。ワープや 岩も 登場。全25ステージ、最後は 13×11 の 大迷路! 矢印で みんなの 次の 動きが 見えるよ。\n" +
      "音楽：魔王魂",
    emoji: "🌀", color: "#e8731a",
    apk: APK_RELEASE + "KaitenMeiro.apk",
    youtube: "https://youtube.com/shorts/ZbyeNl8fiNw",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "マスを えらぶ" },
        { key: "もう一度 クリック", action: "マスを 回す（矢印ボタン・ホイール・右クリックでも）→ 「決定」" },
        { key: "となりの 水色の マス", action: "入れかえ（すぐ ターンが 進む）" },
        { key: "Space / Enter", action: "決定・待つ" },
        { key: "Z / R / Esc", action: "もどす / 最初から / ステージ選択へ" },
      ],
      touch: [
        { key: "タップ", action: "マスを えらぶ" },
        { key: "もう一度 タップ", action: "マスを 回す（矢印ボタンでも）→ 「決定」" },
        { key: "となりの 水色の マス", action: "入れかえ" },
        { key: "待つ / もどす / ヒント", action: "何もしない / 1ターン もどる / 次の 1手" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/08",
  },
  {
    id: "KumataTypingJapan",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataTypingJapan/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "クマタのタイピング旅行 日本旅行編",
    icon: "KumataTypingJapan_icon_t.png",
    seo: {
      title: "ローマ字タイピングゲーム「クマタのタイピング旅行 日本旅行編」 駅名・名所を打って日本1周する無料ゲーム",
      description: "駅名・名所・名物をローマ字で打って、電車・バス・フェリーで日本じゅうを旅するタイピングゲーム。47都道府県・234の駅と港・500か所以上の名所。路線図の上を走る電車、途中下車、ご当地散策、日本1周コースも。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "地理",
    tagline: "駅名・名所を ローマ字で 打って、電車で 日本じゅうを 旅しよう!",
    description:
      "クマタと いっしょに 電車・バス・フェリーで 日本を 旅する タイピングゲーム!\n" +
      "ルーレットで 出た 2つの 行き先から 行きたい ほうの 地名を 打って 出発。路線図の 上を 新幹線・在来線・バス・フェリーが 走るよ。\n" +
      "「次の駅」の 名前を 通りすぎる前に 打てば そのまま 通過。間に合わないと 途中下車して 散策!\n" +
      "到着したら その県を 散策。ご当地の 名所・名物を 打って 発見しよう。見つけた 名所は 「ご当地図鑑」に のこるよ。\n" +
      "47都道府県・234の 駅と港・500か所 以上の 名所。「旅のコース」で 日本1周にも 挑戦できる (太平洋側を 北上 → 日本海側を 南下)。\n" +
      "スマホでは 画面キーボードで 遊べるよ。\n" +
      "音楽：魔王魂 ／ 地図：地球地図日本(国土地理院) ／ 路線：国土数値情報(鉄道データ)(国土交通省)を加工",
    emoji: "🚄", color: "#e0483c",
    apk: APK_RELEASE + "KumataTypingJapan.apk",
    youtube: "https://youtube.com/shorts/Rh5slspjEak",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "ローマ字入力", action: "地名・駅名・名所を 打つ（日本語入力は OFF）" },
        { key: "↑↓ / ←→", action: "タイトルで えらぶ / コース・時間・速さを 変える" },
        { key: "Enter", action: "けってい・つぎの 旅へ" },
        { key: "Backspace", action: "打ちなおし" },
        { key: "Esc", action: "ひと休み（時間が とまる）" },
      ],
      touch: [
        { key: "画面キーボード", action: "画面下の キーを タップして 打つ（次の キーが オレンジに 光る）" },
        { key: "タップ", action: "ボタンを えらぶ" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/12/10",
  },
  {
    id: "KumataTypingWorld",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataTypingWorld/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    title: "クマタのタイピング旅行 世界旅行編",
    icon: "KumataTypingWorld_icon_t.png",
    seo: {
      title: "ローマ字タイピングゲーム「クマタのタイピング旅行 世界旅行編」 回る地球の上を旅して世界1周する無料ゲーム",
      description: "都市・国・名所の名前をローマ字で打って、飛行機・鉄道・船で世界を旅するタイピングゲーム。NASAの衛星画像の地球の上を移動。43の国と地域・132の都市・300か所以上の名所。東まわり・西まわりの世界1周コースも。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "地理",
    tagline: "回る 地球の 上を 飛行機・鉄道・船で! 地名を 打って 世界1周",
    description:
      "クマタと いっしょに 世界を 旅する タイピングゲーム! 東京から 出発だ。\n" +
      "ルーレットで 出た 2つの 行き先から 行きたい ほうの 都市の 名前を 打とう。回る 地球の 上を 飛行機・鉄道・バス・船で 進むよ。\n" +
      "空や 海から 見える 国・海・山脈・名所 (雲海や クジラも!) の 名前を 通りすぎる前に 打とう。ヨーロッパは 鉄道、フィリピンや ギリシャの 島々は 船で めぐるよ。\n" +
      "到着したら その国を 散策。名所・名物を 打って 発見しよう。\n" +
      "43の 国と地域・132の 都市・300か所 以上の 名所。「旅のコース」で 東まわり / 西まわりの 世界1周にも 挑戦できる。\n" +
      "スマホでは 画面キーボードで 遊べるよ。\n" +
      "音楽：魔王魂 ／ 地図：Natural Earth ／ 地球：NASA Earth Observatory (Blue Marble)",
    emoji: "🌏", color: "#2f7fd6",
    apk: APK_RELEASE + "KumataTypingWorld.apk",
    youtube: "https://youtube.com/shorts/xCodbpWK9ZY",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "ローマ字入力", action: "都市・国・名所の 名前を 打つ（日本語入力は OFF）" },
        { key: "↑↓ / ←→", action: "タイトルで えらぶ / コース・時間・速さを 変える" },
        { key: "Enter", action: "けってい・つぎの 旅へ" },
        { key: "Backspace", action: "打ちなおし" },
        { key: "Esc", action: "ひと休み（時間が とまる）" },
      ],
      touch: [
        { key: "画面キーボード", action: "画面下の キーを タップして 打つ（次の キーが オレンジに 光る）" },
        { key: "タップ", action: "ボタンを えらぶ" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/12/10",
  },
  {
    id: "KumataHanabi",
    title: "クマタの花火工房",
    icon: "KumataHanabi_icon_t.png",
    seo: {
      title: "花火作りゲーム「クマタの花火工房」 星を詰めて花火玉を作り花火大会をひらく無料ゲーム",
      description: "花火玉に火薬の星を詰めて、自分だけの打ち上げ花火を作るゲーム。牡丹・菊・冠・柳・椰子・千輪・点滅の7種類×10色、ハートなどの型物も。試し打ちで玉の座り・盆・肩・消え口を採点。作品をならべて花火大会をプロデュースし、ドローンに乗って花火の近くを飛びまわれる。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "星を 詰めて 花火玉を 作ろう! 花火大会も プロデュース",
    description:
      "花火職人の クマタと いっしょに 花火を 作ろう!\n" +
      "半分に わった 玉に 火薬の 星を 詰めていく。なぞると 同じ 星が 続けて 入り、小さな クマタが 投げ入れて くれるよ。\n" +
      "牡丹・菊・冠・柳・椰子・千輪・点滅 の 7種類 × 10色。まん中には ハート・にこちゃん・土星などの 型も 入れられる。\n" +
      "試し打ちで ひゅ〜っと 打ち上げて ドーン! できばえを 玉の座り・盆・肩・消え口 で 採点。花火図鑑で 本物の 花火の ことも わかるよ。\n" +
      "作った 作品を ならべて 0〜10秒の 花火大会を プロデュース。地上・上空・ドローンに 乗って、好きな 場所から 見よう!\n" +
      "BGM：こんとどうふぇ HiLi",
    emoji: "🎆", color: "#d9572b",
    apk: APK_RELEASE + "KumataHanabi.apk",
    youtube: "https://youtube.com/shorts/zFE36zWuRMQ",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "星の 種類・色を えらぶ", action: "左の パネルで クリック" },
        { key: "玉の 上を なぞる / クリック", action: "星を 詰める（右の パネルで 型スタンプ・対称も）" },
        { key: "試し打ち!", action: "打ち上げて 採点" },
        { key: "ドラッグ / ホイール", action: "見まわす / ズーム" },
        { key: "WASD・E/Q", action: "ドローンで 移動・上下" },
      ],
      touch: [
        { key: "タップ・なぞる", action: "星を 詰める / ボタンを おす" },
        { key: "スティック", action: "ドローンを 動かす" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/10",
  },
  {
    id: "KumataPoker",
    title: "クマタのポーカー",
    icon: "KumataPoker_icon.png",
    seo: {
      title: "推理ポーカーゲーム「クマタのポーカー」 表情・会話・カードの並べ方から手札を読む無料ゲーム",
      description: "クマタとウサギ・オオカミ・トントン(ブタ)の4人で遊ぶ5枚ドローポーカー。赤の目・黒の目・偶数の目・奇数の目ののぞき見能力が毎戦時計回りに移動。正直者のウサギ、ポーカーフェイスのオオカミ、おしゃべりなトントンの表情・会話・カードの並べ方から手札を推理し、メモでクセを見ぬこう。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "表情・会話・並べ方から 手札を 読む 4人ポーカー!",
    description:
      "クマタと ウサギ・オオカミ・トントン(ブタ)の 4人で 5回勝負の ドローポーカー。最後に チップが いちばん 多い 人が 優勝!\n" +
      "5枚 配る → 能力を 使う → いらない カードを 交換 → 態度を 決める → 賭ける → 勝負。\n" +
      "のぞき見 能力は 赤の目・黒の目・偶数の目・奇数の目 の 4種類。1戦ごとに 時計回りに となりへ 移るよ。\n" +
      "ウサギは 正直者で 顔に 出る。オオカミは ポーカーフェイス(でも クセが ある?)。トントンは おしゃべりで ヒントを もらす(ウソも まじる)。\n" +
      "表情・会話・カードの 並べ方・交換枚数 から 手札を 推理。「メモ」で 過去の 表情や 発言を 見返して クセを 見ぬこう! クマタも 演技が できるよ。\n" +
      "タイトルで「通常ルール」を えらぶと、のぞき見 能力 なしの ふつうの ドローポーカーで あそべるよ。\n" +
      "音楽：魔王魂",
    emoji: "🃏", color: "#c8553d",
    apk: APK_RELEASE + "KumataPoker.apk",
    youtube: "https://youtube.com/shorts/CQw0Wb6yp5Q",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "ボタン・カードを えらぶ" },
        { key: "能力", action: "「使う」→ のぞく 相手を えらぶ" },
        { key: "交換", action: "いらない カードを クリック → 「○枚 交換する」" },
        { key: "賭け", action: "チェック・ベット / コール・レイズ / おりる" },
        { key: "メモ", action: "みんなの 表情・発言・結果を 見返す" },
      ],
      touch: [
        { key: "タップ", action: "ボタン・カードを えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学校中学年〜", players: "1人", updated: "2026/12/22",
  },
  {
    id: "KumataDaifugo",
    title: "クマタの大富豪",
    icon: "KumataDaifugo_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataDaifugo/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "つよさが変わる大富豪「クマタの大富豪」 ウサギ・オオカミ・トントンと遊ぶ無料トランプゲーム",
      description: "カードの強さが試合中に何度も変わるオリジナル大富豪。最強の数字と昇順・降順がルーレットで決まり、場が4回流れるか、ジョーカーが出た瞬間に強さが変わる!正直者のウサギ、ポーカーフェイスのオオカミ、おしゃべりなトントンの表情や会話から手札を読もう。2〜4人対戦、1・3・5回戦。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "カードの つよさが どんどん かわる! 4人で あそぶ 大富豪",
    description:
      "クマタと ウサギ・オオカミ・トントンで 大富豪! でも この 大富豪は カードの つよさが 試合中に 何度も かわるよ。\n" +
      "「さいきょうの 数字」と「昇順・降順」が ルーレットで きまる。例：さいきょう 7・昇順 なら 8 < 9 < … < A < 3 < … < 7。\n" +
      "場が 4かい ながれると つよさが かわる! ジョーカーを 出すと その しゅんかんに かわって、場の カードも 新しい つよさで くらべ直し。\n" +
      "右の「つよさの はしご」で いまの じゅんばんと 自分の 手札が いつでも 見られる。\n" +
      "ウサギは 正直者で 顔に 出る。オオカミは ポーカーフェイスで 作戦上手。トントンは おしゃべりで ヒントを もらしちゃう。\n" +
      "あいては 1〜3人から えらべて、1・3・5かいせんの 合計点で ゆうしょうを きめるよ。\n" +
      "タイトルで「通常ルール」を えらぶと、つよさが かわらない ふつうの 大富豪(3 < … < A < ジョーカー)で あそべるよ。\n" +
      "BGM：こんとどうふぇ HiLi",
    emoji: "👑", color: "#d9932b",
    apk: APK_RELEASE + "KumataDaifugo.apk",
    youtube: "https://youtube.com/shorts/FU07mcz2lBU",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "カードを えらぶ（返す ときは まい数が 自動で そろう）" },
        { key: "「だす」", action: "えらんだ カードを 出す" },
        { key: "「パス」", action: "出さない（場が ながれるまで 出せない）" },
        { key: "カードの 上の 数字", action: "いまの つよさ（12が さいきょう、★は ジョーカー）" },
      ],
      touch: [
        { key: "タップ", action: "カードを えらぶ → 「だす」/「パス」" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/22",
  },
  {
    id: "TorokkoRace",
    title: "クマタのジャングルジムトロッココースター",
    icon: "TorokkoRace_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/TorokkoRace/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "パイプのコースを走るレースゲーム「クマタのジャングルジムトロッココースター」 道をえらんでゴールをめざす無料3Dゲーム",
      description: "パイプでできたジャングルジムのコースを、クマタがトロッコで走る3Dレースゲーム。交点ごとに進む道をえらび、さびたパイプ・90°まわるポール・押し出しブロック・ワープ球などの罠をよけてゴールをめざそう。ライオン・オオカミ・ウサギのCPUとレース、タイムアタック、全30面。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "パイプの 交点で 道を えらんで ゴールを めざせ! ジャングルジムの トロッココースター",
    description:
      "クマタが トロッコに のって、パイプで できた ジャングルジムの コースを 走るよ! トロッコは 自動で 進むので、交点に 着く 前に まっすぐ・右・左・上の段・下の段 から 道を えらぼう。\n" +
      "上りは おそくて 下りは はやい。近い 道が 速い 道とは かぎらない!\n" +
      "さびたパイプは 乗ると 崩れて 落ちる。しま模様の まわるポールは トロッコごと 90° まわる（黄黒=下 水色=上 緑=右 紫=左）。押し出しブロックは 赤の ときに 横を 通ると 落とされる! ワープ球も あるよ。落ちたら スタートから やりなおし。\n" +
      "レースは ライオン・オオカミ・ウサギの CPU 3人と 競争、だれかが ゴールしたら 終わり。タイムアタックは 制限時間内に ゴールを めざそう。\n" +
      "ステージは 全30面。数字が 大きいほど コースが 大きく、罠が 多くなる!\n" +
      "音楽：魔王魂",
    emoji: "🎢", color: "#e8892b",
    apk: APK_RELEASE + "TorokkoRace.apk",
    youtube: "https://youtube.com/shorts/edON3lo9V-s",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "← → (A / D)", action: "左・右" },
        { key: "↑", action: "まっすぐ" },
        { key: "W / スペース", action: "上の段へ" },
        { key: "S / シフト", action: "下の段へ" },
        { key: "画面下の ボタン", action: "クリックでも 道を えらべる" },
        { key: "Esc", action: "タイトルへ" },
      ],
      touch: [
        { key: "画面下の ボタン", action: "タップで 進む 道を えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/13",
  },
  {
    id: "CatsWayHome3",
    title: "Cat's Way Home 3",
    icon: "CatsWayHome3_icon.png",
    webgl: "https://kumatas.github.io/kumataworld-games/CatsWayHome3/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "「Cat's Way Home 3」 暗い迷路をライトで照らして白ネコを家へ 無料の迷路パズルゲーム",
      description: "白ネコが暗い迷路をぬけておうちへ帰る、ターン制の迷路パズルゲーム。スライムと電池はライトの中だけ見える。矢印で次の動きを読み、残りの電池を考えながら、追いかけてくるスライムをよけて進もう。全30ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "暗い 迷路を ライトで 照らして、白ネコを おうちへ!",
    description:
      "白ネコが 迷路を ぬけて おうちへ 帰る、1手ずつ 考える パズルゲーム。ネコが 1マス 動くと、スライムたちも 動く。ふれたら アウト!\n" +
      "スライムと 電池は ライトの 中だけ 見えるよ。小・中・大の 3段階で、広く 照らすほど 電池が たくさん へる。電池を ひろうと +12!\n" +
      "スライムの 矢印は「次に 進む 向き」。必ず その 通りに 動くので、「待つ」で やりすごすのも 作戦。\n" +
      "スライムは 5しゅるい。青=ネコが 動いた ときだけ 動く、黄=まっすぐ 進んで 引き返す、緑=見回り、紫=気まぐれ、赤=追いかけてくる。しげみに かくれると 安全だよ。\n" +
      "全30ステージ。お庭の 迷路から 地下いせきまで、★3つを めざそう!\n" +
      "音楽：魔王魂",
    emoji: "🔦", color: "#3b5fa8",
    apk: APK_RELEASE + "CatsWayHome3.apk",
    youtube: "https://youtube.com/shorts/3lV1LqR3WOc",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "矢印 / WASD", action: "ネコが 1マス 動く" },
        { key: "スペース", action: "待つ" },
        { key: "1 / 2 / 3", action: "ライト 小・中・大（0 で けす）" },
        { key: "クリック", action: "ボタン・となりの マスでも 動ける" },
        { key: "Esc", action: "ひとやすみ" },
      ],
      touch: [
        { key: "▲▼◀▶", action: "ネコが 1マス 動く" },
        { key: "待つ", action: "その場で 待つ" },
        { key: "大・中・小", action: "ライトの 広さを かえる" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/15",
  },
  {
    id: "BugMaze",
    title: "Bug Maze（バグ・メイズ）",
    icon: "BugMaze_icon.png",
    webgl: "https://kumatas.github.io/kumataworld-games/BugMaze/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "「Bug Maze」 9匹の昆虫から選んで木の迷路をかけぬける 無料の迷路アクションゲーム",
      description: "カブトムシ、クワガタ、クモ、ホタルなど9匹の昆虫から1匹を選び、木をほって作った大きな迷路を進むアクションゲーム。同じ色の部屋へ飛んで近道をしたり、特殊能力で敵をひっくり返したりしてゴールをめざそう。全20ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "9匹の 昆虫から えらんで、木の 迷路を かけぬけろ!",
    description:
      "木を ほって 作った 大きな 迷路を、昆虫に なって かけぬける アクションゲーム。敵の 虫を よけたり、後ろから ねらったりして、星の ゴールを めざそう!\n" +
      "昆虫は カブトムシ・クワガタ・カマキリ・トンボ・バッタ・セミ・クモ・ホタル・スズメバチの 9しゅるい。速さも 体力も 特殊能力も ちがうよ。\n" +
      "細い 通路は 前にしか 進めない。向きを 変えられるのは、踊り場と 曲がり角だけ。同じ色の 踊り場へは ひとっ飛び! (クモは 飛べないけれど、歩いても 必ず ゴールできるよ)\n" +
      "敵は 後ろが 弱点。輪の 色で 動きが わかる。青=いっしょに 動く、赤=追いかけてくる、黄=まっすぐ 進む。\n" +
      "全20ステージ。床の 色は 1ステージに 10通り。★3つを めざそう!\n" +
      "音楽：魔王魂",
    emoji: "🐞", color: "#a8622a",
    apk: APK_RELEASE + "BugMaze.apk",
    youtube: "https://youtube.com/shorts/hS_43GKyrOY",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "矢印", action: "向いている 方へ 進む・踊り場で まわる" },
        { key: "スペース", action: "攻撃" },
        { key: "X", action: "特殊能力" },
        { key: "F", action: "同じ色の 踊り場へ 飛ぶ" },
        { key: "M", action: "地図（時間が 止まる）" },
        { key: "Esc", action: "ひとやすみ" },
      ],
      touch: [
        { key: "前へ", action: "おしている 間 進む" },
        { key: "左へ・右へ・反転", action: "踊り場で 向きを かえる" },
        { key: "攻撃・特殊", action: "敵を たおす" },
        { key: "飛ぶ", action: "光る 部屋を おしても 飛べる" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/16",
  },
  {
    id: "ColorPush",
    title: "カラープッシュ",
    icon: "ColorPush_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/ColorPush/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "「カラープッシュ」 色パネルをへこませて白と黒の玉をゴールへころがす 無料の3Dパズルゲーム",
      description: "色をえらぶと、その色のパネルがぜんぶへこむ。盤は1手ごとに下・左・上・右とかたむき、玉はへこんだパネルの上をころがる。白い玉は白、黒い玉は黒のゴールへ入れよう。ふちから落ちる「わくなし」モードもある全30ステージ×2モード、ステージ別ランキングつき。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "色パネルを へこませて、白と 黒の 玉を ゴールへ ころがせ!",
    description:
      "色を えらぶと、その色の パネルが ぜんぶ へこむ。盤は 1手ごとに 下 → 左 → 上 → 右 と かたむいて、玉は へこんだ パネルの 上を ころがるよ。\n" +
      "前の色は 玉が ころがりおわってから 上がる。へこんでいる色を もう一度 おすと もどり、「そのまま」なら 今の へこみのまま かたむく。\n" +
      "白い玉は 白、黒い玉は 黒の ポケットへ。ぶつかると 痛い顔、ゴールに 入ると 大よろこび!\n" +
      "「わくなし」モードでは、ゴールの ない ふちから 出ると 落ちる! 玉が 1つでも 残っていれば つづけられるよ。\n" +
      "得点 = ゴールした玉 × 1000 − 押した回数 × 10(時間は 関係なし)。全30ステージ × 2モード、ステージごとの ランキングで 競おう!\n" +
      "音楽：魔王魂",
    emoji: "🟥", color: "#2465d8",
    apk: APK_RELEASE + "ColorPush.apk",
    youtube: "https://youtube.com/shorts/riBmpZjp6wU",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "1〜6", action: "色を えらぶ（盤の パネルを クリックしても OK）" },
        { key: "スペース", action: "そのまま（今の へこみのまま かたむける）" },
        { key: "Z", action: "1手 もどす" },
        { key: "R", action: "やりなおし" },
      ],
      touch: [
        { key: "色の ボタン", action: "その色の パネルを へこませる" },
        { key: "パネル", action: "おした パネルの 色を えらぶ" },
        { key: "そのまま", action: "今の へこみのまま かたむける" },
        { key: "縦・横", action: "スマホは 縦でも 横でも OK" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/18",
  },
  {
    id: "KumataOrchestra",
    title: "クマタのオーケストラ",
    icon: "KumataOrchestra_icon.png",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataOrchestra/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    seo: {
      title: "「クマタのオーケストラ」 ピアノの鍵盤で弾くほど動物が集まる 無料の3D音ゲー",
      description: "流れてくる音符にあわせてピアノの鍵盤を弾こう。正解がふえるたびに、オオカミのチェロ、ウサギのバイオリン、ゴリラのティンパニ…と動物が1匹ずつ楽器の前にやってきて、すべての楽器がそろうとオーケストラ完成。きらきら星・エリーゼのために・カノン・天国と地獄・歓喜の歌の5曲、4鍵〜12鍵の4段階。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "音楽",
    tagline: "ピアノを 弾くほど 動物が 集まって、オーケストラが 完成!",
    description:
      "舞台には、曲の パートの 数だけ 楽器が 置いてあるよ。はじめは クマタの ピアノだけ。流れてくる 音符に あわせて 鍵盤を 弾こう。\n" +
      "正解が ふえるたびに、オオカミの チェロ、ウサギの バイオリン、ゴリラの ティンパニ…と 動物が 1匹ずつ やってきて、音が どんどん 重なっていく。\n" +
      "すべての 楽器に 動物が そろったら オーケストラ 完成! 指揮者の ライオンも 登場するよ。\n" +
      "曲は きらきら星 / エリーゼのために / カノン / 天国と地獄 / 歓喜の歌 の 5曲。むずかしさは やさしい 4鍵 〜 ピアニスト 12鍵(黒鍵も)。\n" +
      "得点 = 正解率(正解した 音符 ÷ 来た 音符)。クリアしたら「みんなで 演奏」で 完成した オーケストラを きけるよ。\n" +
      "自分の 曲(MP3・WAV・OGG・MIDI)の 取り込みは Windows版・Android版で できます。\n" +
      "音源：GeneralUser GS(S. Christian Collins) / シンセ：MeltySynth(Nobuaki Tanaka, MIT License)",
    emoji: "🎻", color: "#b0475f",
    apk: APK_RELEASE + "KumataOrchestra.apk",
    youtube: "https://youtube.com/shorts/tOdEPoLxDa4",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "S D F J K L", action: "鍵盤を 弾く(ふつう。やさしい D F J K / むずかしい A〜; / ピアニスト A〜J + W E T Y U)" },
        { key: "クリック", action: "鍵盤を クリックしても 弾ける" },
        { key: "Esc", action: "ひとやすみ" },
      ],
      touch: [
        { key: "鍵盤", action: "タッチして 弾く(同時おしも OK)" },
        { key: "せってい", action: "音が ずれるときは 判定タイミングを 合わせる" },
        { key: "縦・横", action: "スマホは 縦でも 横でも OK" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/18",
  },
  {
    id: "KumataTreasure",
    title: "クマタの宝探し",
    icon: "KumataTreasure_icon.png",
    seo: {
      title: "数字をヒントに爆弾をよけて宝を探す「クマタの宝探し」 マインスイーパー風の推理ゲーム 無料",
      description: "マスに乗ると周り8マスの爆弾(黒)・宝(赤)・アイテム(青)の数が出る、マインスイーパー風の宝探しゲーム。数字から推理して爆弾をよけ、金貨・ルビー・王冠を集めながらゴールの旗へ。まっすぐ行くと爆弾や木がじゃまをする!ハート・虫めがね・お守りのアイテムも。初級〜激ムズの4難易度×5ステージ+ランダム島。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "数字を ヒントに 爆弾を よけて、宝を 見つけながら ゴールの 旗へ!",
    description:
      "クマタと いっしょに 宝の 島を 探検しよう! 島の 地面には 爆弾・宝・アイテムが かくれていて、はじめは 地面しか 見えないよ。\n" +
      "クマタが マスに 乗ると、周り 8マスに かくれている 数が 出る。左上の 黒 = 爆弾、右下の 赤 = 宝、右上の 青 = アイテム。数字を 組み合わせて 推理しよう!\n" +
      "爆弾を ふむと ライフ -1、0 で ゲームオーバー。宝は 金貨 100 / ルビー 300 / 王冠 500 点。アイテムは ハート(ライフ +1)・虫めがね(近くの 爆弾が わかる)・お守り(爆弾を 1回 ふせぐ)。\n" +
      "ゴールまで まっすぐ 行こうと すると 爆弾や 木が じゃまを する! 安全な 遠回りの 道を さがそう(爆弾を ふまない 道は かならず 1本 ある)。\n" +
      "宝を 全部 集めなくても ゴールで クリア。★1 ゴール / ★2 宝 半分 / ★3 宝 全部。初級〜激ムズの 4難易度 × 5ステージ + 毎回 ちがう ランダム島。\n" +
      "音楽：魔王魂",
    emoji: "💰", color: "#d9921a",
    apk: APK_RELEASE + "KumataTreasure.apk",
    youtube: "https://youtube.com/shorts/M37daXwJRIY",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "となりの マス(ななめも OK)へ 1歩。歩いた マスなら 遠くでも そこまで 歩く" },
        { key: "矢印キー / WASD", action: "上下左右に 1歩" },
        { key: "Q E Z C", action: "ななめに 1歩(テンキー 7 9 1 3 も)" },
        { key: "右クリック / M", action: "あやしい マスに 爆弾マーク / マークモード" },
        { key: "V", action: "ズーム(クマタの 周りを 大きく)" },
        { key: "R", action: "やりなおし" },
        { key: "Esc", action: "ステージ選択へ" },
      ],
      touch: [
        { key: "タップ", action: "となりの マスへ 1歩。歩いた マスなら 遠くでも そこまで 歩く" },
        { key: "マークを つける", action: "ボタンを 押してから マスを タップで 爆弾マーク" },
        { key: "ズーム", action: "クマタの 周りを 大きく 表示(上級・激ムズは 最初から ON)" },
        { key: "横向き", action: "スマホは 横向きで あそんでね" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/19",
  },
  {
    id: "KumataShichinarabe",
    title: "クマタの七並べ",
    icon: "KumataShichinarabe_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataShichinarabe/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    apk: APK_RELEASE + "KumataShichinarabe.apk",
    youtube: "https://youtube.com/shorts/QIBBsuMn8mU",
    seo: {
      title: "ジョーカーと循環ルールの4人七並べ「クマタの七並べ」 無料トランプゲーム",
      description: "クマタとウサギ・オオカミ・トントン(ブタ)の4人で遊ぶ七並べ。ジョーカーを好きな場所に置くと、そのカードを持つ人が強制出し+次の人はスキップ。AとKがつながる循環ルール、つながるカードを続けて出せる連続出しも。3ラウンドの合計点で優勝を決めよう。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "ジョーカー・循環・連続出しの 4人 七並べ!",
    description:
      "クマタと ウサギ・オオカミ・トントン(ブタ)の 4人で 3ラウンドの 七並べ。あがった 順に 3・2・1・0点、合計点で 優勝を きめるよ!\n" +
      "トランプ 52枚 + ジョーカーを 全員に 配って、各マークの 7 から スタート。場の カードの となりに つながる 数字を 出していこう。\n" +
      "ジョーカーは 今 出せる 場所の 好きな ところに 置ける。その 場所の カードを 持っている 人は 強制的に 出して、次の 人は 1回 スキップ!\n" +
      "A まで 出たら 続きに K、K まで 出たら 続きに A(循環ルール)。出した カードに つながる カードを 持っていれば 続けて 出せる(連続出し)。\n" +
      "ウサギは 正直者、オオカミは ポーカーフェイスで 道を ふさぐのが うまい、トントンは おしゃべりで ヒントを もらす(ウソも まじる)。\n" +
      "タイトルで「通常ルール」を えらぶと、ジョーカー・循環・連続出し なしの ふつうの 七並べ(52枚)で あそべるよ。\n" +
      "音楽：魔王魂",
    emoji: "7️⃣", color: "#7a3fa0",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "光っている 手札(今 出せる カード)を 出す" },
        { key: "ジョーカー", action: "ジョーカーを クリック → 光る 場所を クリックして 置く(「もどる」で やりなおし)" },
        { key: "連続出し", action: "続けて 出す カードを クリック / 「ここで おわる」" },
        { key: "ルール", action: "あそびかた・追加ルールを 見る" },
      ],
      touch: [
        { key: "タップ", action: "カード・場所・ボタンを えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/22",
  },
  {
    id: "ZeroCube",
    title: "Zero³（ゼロキューブ）",
    icon: "ZeroCube_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/ZeroCube/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    apk: APK_RELEASE + "ZeroCube.apk",
    youtube: "https://youtube.com/shorts/4elufEc99ek",
    seo: {
      title: "数字キューブを入れかえて全部の列を0にする立体パズル「Zero³（ゼロキューブ）」 無料",
      description: "ルービックキューブのように並んだ−9〜+9の数字キューブを入れかえて、たて・よこ・奥行きすべての列の合計を0にする立体パズル。0になった列の数でキューブの色が黄緑→青→紫に変わり、全部紫でクリア。ヒントで正解の位置のキューブが赤く光る。2×2×2練習・3×3×3・4×4×4の3サイズ、問題は毎回ランダム。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "edu", subject: "算数",
    tagline: "数字キューブを 入れかえて、たて・よこ・奥行き 全部の 列を 0 に しよう!",
    description:
      "ルービックキューブの ように 並んだ 数字キューブの 立体パズル。キューブには −9 〜 +9 の 数字が 書いてあるよ。\n" +
      "左右・上下・奥行き の どの 列も、合計が ちょうど 0 に なるように キューブを 入れかえよう!\n" +
      "0 に なった 列の 数で キューブの 色が かわる。グレー 0列 → 黄緑 1列 → 青 2列 → 紫 3列(完成)。全部 紫に なったら クリア!\n" +
      "キューブを 選ぶと、その キューブが 入っている 3本の 列の 合計が 見られる。こまったら ヒント … 今 正解の 位置に ある キューブが 赤く 光るよ。\n" +
      "2×2×2 練習 / 3×3×3 ふつう(27列) / 4×4×4 むずかしい(48列)。問題は 毎回 ランダムで、かならず 解けるよ。\n" +
      "音楽：魔王魂",
    emoji: "🧊", color: "#6a3fd0",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "キューブを 選ぶ → もう 1つ クリックで 入れかえ" },
        { key: "ドラッグ", action: "キューブを 別の キューブの 上で 離すと 入れかえ" },
        { key: "空いている 所を ドラッグ / 右ドラッグ", action: "立体を 回転" },
        { key: "ホイール", action: "ズーム" },
        { key: "ヒント", action: "正解の 位置に ある キューブが 赤く 光る" },
      ],
      touch: [
        { key: "タップ", action: "キューブを 選ぶ → もう 1つ タップで 入れかえ(ドラッグでも OK)" },
        { key: "空いている 所を スワイプ", action: "立体を 回転" },
        { key: "2本指 ピンチ", action: "ズーム" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/20",
  },
  {
    id: "KumataSensou",
    title: "クマタの戦争！",
    icon: "KumataSensou_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games/KumataSensou/webgl/index.html",   // 1GB の 上限の ため kumataworld-games に おいてある
    apk: APK_RELEASE + "KumataSensou.apk",
    youtube: "https://youtube.com/shorts/dRILPLBTxVs",
    seo: {
      title: "ルーレットで効果が決まる4人トランプ戦争「クマタの戦争！」 無料カードゲーム",
      description: "クマタとウサギ・オオカミ・トントン(ブタ)の4人で遊ぶトランプの「戦争」。13回戦で一番大きい数字を出した人が場のカードをもらう。+2・×2・−2・反転の4つの特殊ルールは、こっそり使うか決めてからルーレットで効果が決まる。同点なら戦争でカードが次の勝負へ持ちこし。特殊ルールなしの通常ルールも選べます。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "使うか きめてから ルーレット！ 4人で 13回戦の トランプ「戦争」",
    description:
      "クマタと ウサギ・オオカミ・トントン(ブタ)の 4人で トランプの「戦争」。13枚の 手札から 1枚ずつ 出して、いちばん 大きい 数字の 人が 場の カードを ぜんぶ もらえる! 13回戦で もらった カードが いちばん 多い 人が 優勝。\n" +
      "同点で トップが ならんだら「戦争」! カードは 場に のこって、次の 勝負の 勝者が まとめて もらうよ。\n" +
      "特殊ルールは +2・×2・−2・反転 の 4つで、ひとり 1回ずつ。カードを 出したら こっそり「使う」か きめて いっせいに 公開。使う 人だけ ルーレットを 回して 効果が きまる!\n" +
      "反転は「いちばん 小さい 数字が 勝ち」。反転を 使った 人数が 偶数なら 打ち消しあうよ。\n" +
      "タイトルで「通常ルール」を えらぶと、特殊ルール なしの ふつうの 戦争で あそべるよ。\n" +
      "ウサギは 正直者、オオカミは ポーカーフェイスで 計算上手、トントンは おしゃべり(ウソも まじる)。\n" +
      "音楽：魔王魂",
    emoji: "⚔️", color: "#b8432f",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "出す カードを えらぶ" },
        { key: "「使う！（回す）」", action: "特殊ルールを 使って ルーレットを 回す / 「使わない」" },
        { key: "ルール", action: "あそびかた・特殊ルールを 見る" },
      ],
      touch: [
        { key: "タップ", action: "カード・ボタンを えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/22",
  },
  {
    id: "KumataBlackjack",
    title: "クマタのブラックジャック",
    icon: "KumataBlackjack_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games2/KumataBlackjack/webgl/index.html",   // 1GB の 上限の ため kumataworld-games2 に おいてある
    apk: APK_RELEASE + "KumataBlackjack.apk",
    youtube: "https://youtube.com/shorts/VB65DDE-itU",
    seo: {
      title: "能力と記憶で21をねらう4人ブラックジャック「クマタのブラックジャック」 無料トランプゲーム",
      description: "クマタとウサギ・オオカミ・トントン(ブタ)の4人で遊ぶブラックジャック。もう1枚引くか、これで勝負するか。21を超えずに一番大きい人が勝ち、先に5勝で優勝。相手のカードは勝負まで秘密で、使用済みカードから残りを読む。毎回だれか1人に引き直し・バースト救済・安全停止の能力が当たる。能力なしの通常ルールも選べます。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "能力と 記憶で 21を ねらえ！ 4人で 先に 5勝した 人が 優勝",
    description:
      "クマタと ウサギ・オオカミ・トントン(ブタ)の 4人で ブラックジャック! 2枚ずつ 配られた カードから「もう1枚 ひく」か「これで 勝負」か。21を こえずに いちばん 大きい 人が 勝ち。先に 5勝した 人が 優勝!\n" +
      "A は 1 か 11、J・Q・K は 10。カードは 3枚まで。同点なら 枚数が 少ない 人の 勝ち(2枚で 21 = ブラックジャック が 最強)。\n" +
      "相手の カードは 勝負まで ひみつ。画面の 使用済みカードを 見て、残りの カードを 読もう!\n" +
      "毎回戦 だれか 1人に 能力が 当たって 全員に 公開。引き直し(1枚 交換)・バースト救済(こえた カードを 山札の 下へ)・安全停止(こえるなら 引かない)。\n" +
      "タイトルで「通常ルール」を えらぶと、能力なしの ふつうの ブラックジャックで あそべるよ。\n" +
      "ウサギは 正直者で 顔に 出る、オオカミは ポーカーフェイスで カードを 数える、トントンは おしゃべり(ウソも まじる)。\n" +
      "音楽：魔王魂",
    emoji: "🂡", color: "#2f7a4a",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "「もう1枚 ひく」/「これで 勝負」を えらぶ" },
        { key: "引き直し", action: "能力が 当たったら 交換する カードを えらぶ" },
        { key: "ルール", action: "あそびかた・能力を 見る" },
      ],
      touch: [
        { key: "タップ", action: "ボタンを えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/28",
  },
  {
    id: "KumataBabanuki",
    title: "クマタのババヌキ",
    icon: "KumataBabanuki_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games2/KumataBabanuki/webgl/index.html",   // 1GB の 上限の ため kumataworld-games2 に おいてある
    apk: APK_RELEASE + "KumataBabanuki.apk",
    youtube: "https://youtube.com/shorts/CLU9oRA_Ic8",
    seo: {
      title: "絵札の効果とジョーカー探知の4人ババ抜き「クマタのババヌキ」 無料トランプゲーム",
      description: "クマタとウサギ・オオカミ・トントン(ブタ)の4人で遊ぶババ抜き。そろったペアを捨てて、最後までジョーカーを持っていた人が負け。特別ルールではKのペアでもう一度引く、Qで逆回り、Jで次の人をスキップ。1回だけ使える「ジョーカー探知」でジョーカーの持ち主がわかる。特別ルールなしの通常ルールも選べます。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "K・Q・J の 効果と ジョーカー探知！ 4人で あそぶ ババヌキ",
    description:
      "クマタと ウサギ・オオカミ・トントン(ブタ)の 4人で ババヌキ! 同じ 数字が そろったら すてて、最後まで ジョーカーを 持っていた 人が 負け。3回戦で 1位3点・2位2点・3位1点の 合計を きそうよ。\n" +
      "特別ルール: 絵札の ペアを すてると 効果が 発動! K は もう一度 引く、Q は 逆回り、J は 次の 人を スキップ。\n" +
      "特殊能力「ジョーカー探知」は 1回戦に 1回だけ。今 ジョーカーを 持っている 人が わかるよ。\n" +
      "カードに 1回 タップで 手を かけると 相手の 顔が 変わるかも? もう1回 タップで 引こう。\n" +
      "タイトルで「通常ルール」を えらぶと、ふつうの ババヌキで あそべるよ。\n" +
      "ウサギは 正直者で 顔に 出る、オオカミは ポーカーフェイス、トントンは おしゃべり(ウソも まじる)。\n" +
      "音楽：魔王魂",
    emoji: "🃏", color: "#7b3fb0",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "クリック", action: "相手の カードに 手を かける → もう1回で 引く" },
        { key: "ジョーカー探知", action: "1回戦に 1回、ジョーカーの 持ち主が わかる" },
        { key: "ルール", action: "あそびかた・特別ルールを 見る" },
      ],
      touch: [
        { key: "タップ", action: "カード・ボタンを えらぶ" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/28",
  },
  {
    id: "KumataGomi2D",
    title: "クマタのゴミ収集車2D",
    icon: "KumataGomi2D_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games2/KumataGomi2D/webgl/index.html",   // 1GB の 上限の ため kumataworld-games2 に おいてある
    apk: APK_RELEASE + "KumataGomi2D.apk",
    youtube: "https://youtube.com/shorts/5lEzXGMuy2k",
    seo: {
      title: "回収ルートを考えるゴミ収集車ゲーム「クマタのゴミ収集車2D」 無料ブラウザゲーム",
      description: "村や町の全体を上から見ながら、ゴミ収集車でゴミをぜんぶ集めて清掃センターにもどるルート考えゲーム。窓に明かりがついた家は、あとからゴミを出すかも。赤信号は自分で止まり、信号無視や衝突はパトカーで+10秒。タイムでランクS〜Dが決まる全6ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "どの 道順で 集める？ 町 全体を 見ながら ルートを 考える ゴミ収集",
    description:
      "クマタの ゴミ収集車で、町じゅうの ゴミを ぜんぶ 集めて 清掃センターに もどろう! もどった タイムで ランク(S〜D)が きまるよ。\n" +
      "2D版は 町 全体を 上から 見わたせる。どの 道順で まわれば いちばん 早いか、ルートを 考えるのが ポイント!\n" +
      "ゴミの 横で 止まると クマタが 降りて 回収(1こ 2秒)。\n" +
      "窓に 明かりが ついた 家は、あとから ゴミを 出すかも? よく 見て まわろう。\n" +
      "赤信号では 自分で ブレーキ! 信号無視や 車との 衝突は パトカーが 来て +10秒。\n" +
      "止まってから ↓を 押し直すと バック、「Uターン」ボタンで 向きを かえられるよ。\n" +
      "のどかな 村から にぎやかな 街まで 全6ステージ。3D版「クマタのゴミ収集車3D」も あるよ。\n" +
      "音楽：魔王魂",
    emoji: "🚛", color: "#d9822b",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "↑ / W", action: "アクセル" },
        { key: "↓ / S・スペース", action: "ブレーキ (止まって 押し直すと バック)" },
        { key: "← → / A・D", action: "次の 交差点で 曲がる 向きを 予約" },
        { key: "U", action: "Uターン (止まって いる とき)" },
        { key: "Esc", action: "タイトルへ" },
      ],
      touch: [
        { key: "画面の ボタン", action: "左・右・ブレーキ・アクセル・Uターン" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/28",
  },
  {
    id: "KumataGomi",
    title: "クマタのゴミ収集車3D",
    icon: "KumataGomi_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games2/KumataGomi/webgl/index.html",   // 1GB の 上限の ため kumataworld-games2 に おいてある
    apk: APK_RELEASE + "KumataGomi.apk",
    youtube: "https://youtube.com/shorts/UL393-STzVU",
    seo: {
      title: "3Dの町を走ってゴミを集める運転ゲーム「クマタのゴミ収集車3D」 無料ブラウザゲーム",
      description: "3Dの村や町をゴミ収集車で走って、ゴミをぜんぶ集めて清掃センターにもどる運転ゲーム。ゴミの横で止まるとクマタが回収。あとからゴミを出す家は窓の明かりがヒント。赤信号は自分で止まり、信号無視や衝突はパトカーで+10秒。タイムでランクS〜Dが決まる全6ステージ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "3Dの 町を 走って ゴミを 集めよう！ 信号無視は パトカーが 来るよ",
    description:
      "クマタの ゴミ収集車を 運転して、3Dの 村や 町の ゴミを ぜんぶ 集めて 清掃センターに もどろう! もどった タイムで ランク(S〜D)が きまるよ。\n" +
      "ゴミの 横で 止まると クマタが 降りて ゴミを 運ぶ(1こ 2秒)。\n" +
      "窓に 明かりが ついた 家は、あとから ゴミを 出すかも? 右上の 地図も 見ながら まわろう。\n" +
      "赤信号では 自分で ブレーキ! 信号無視や 車との 衝突は パトカーが 来て +10秒。\n" +
      "止まってから ↓を 押し直すと バック、「Uターン」ボタンで 向きを かえられるよ。カメラは 収集車 / 町全体を 切りかえ。\n" +
      "のどかな 村から にぎやかな 街まで 全6ステージ。町 全体を 見ながら ルートを 考える 2D版「クマタのゴミ収集車2D」も あるよ。\n" +
      "音楽：魔王魂",
    emoji: "🚚", color: "#3f8f4a",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "↑ / W", action: "アクセル" },
        { key: "↓ / S・スペース", action: "ブレーキ (止まって 押し直すと バック)" },
        { key: "← → / A・D", action: "次の 交差点で 曲がる 向きを 予約" },
        { key: "U", action: "Uターン (止まって いる とき)" },
        { key: "Z", action: "カメラ 切りかえ (収集車 / 町全体)" },
        { key: "Esc", action: "タイトルへ" },
      ],
      touch: [
        { key: "画面の ボタン", action: "左・右・ブレーキ・アクセル・Uターン" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/28",
  },
  {
    id: "KeshigomuRace",
    title: "Knock MiniCar Racers",
    icon: "KeshigomuRace_icon_t.png",
    webgl: "https://kumatas.github.io/kumataworld-games2/KeshigomuRace/webgl/index.html",   // 1GB の 上限の ため kumataworld-games2 に おいてある
    apk: APK_RELEASE + "KeshigomuRace.apk",
    youtube: "https://youtube.com/shorts/3QCsb-3Nrhg",
    seo: {
      title: "ノック式ペンのバネで車を弾く机の上のレースゲーム「Knock MiniCar Racers」 無料3D物理ゲーム",
      description: "教室の机をつないだコースを、おもちゃのミニカーで走るターン制の3Dレースゲーム。車のうしろのノック式ペンを引っぱってはなすとバネの力で発射。ゴールのわくの中で止まったらゴール、机から落ちたらやりなおし。下敷き・段ボール・こぼれた水で滑り方が変わる。ジャンプ台、定規の細い橋、先生の三角定規の穴などの仕掛けがある全15ステージ。CPU3台とのレースと、何回でゴールできるかのランキング付きひとりでチャレンジ。PC・スマホのブラウザで無料で遊べます。",
    },
    category: "play",
    tagline: "ノック式ペンの バネで 車を 弾いて、教室の 机の コースを 走れ！",
    description:
      "教室の 机を つないだ コースを、おもちゃの ミニカーで 走る ターン制の レース! 車の うしろの ノック式ペンを 引っぱって はなすと、バネの 力で 車が 発射するよ。\n" +
      "順番に 1回ずつ 弾いて、旗の 机(チェックポイント)を 順に 通ろう。ゴールの わくの 中で 止まったら ゴール! 通りすぎて 落ちたら だめ。\n" +
      "机から 落ちたら スタートから やりなおし。長い コースは 再スタート旗を 通ると そこから やりなおせるよ。\n" +
      "路面で すべり方が かわる! 下敷き・クリアファイルは よくすべる、段ボールは ザラザラ、ゴムマットは すぐ止まる。こぼれた 水は とても すべるよ。\n" +
      "ジャンプ台で 机の すきまを とびこえたり、定規 1本の 細い橋を わたったり、先生用の 大きな 三角定規の 穴を とびぬけたり。全15ステージ。\n" +
      "「レース」は CPU 3台と きょうそう(体当たりで 落としても OK)。「ひとりで チャレンジ」は 何回で ゴールできるかの ランキング つき。\n" +
      "音楽：魔王魂",
    emoji: "🏎️", color: "#d23b2f",
    screenshots: ["ss1.jpg", "ss2.jpg", "ss3.jpg", "ss4.jpg", "ss5.jpg", "ss6.jpg"],
    controls: {
      pc: [
        { key: "左ドラッグ → はなす", action: "ペンを 引っぱって 発射 (長く 引くほど 強い)" },
        { key: "← → / A・D", action: "見る 向きを かえる (右ドラッグでも)" },
        { key: "M / 「全体」", action: "コース全体を 真上から 見る" },
        { key: "≡", action: "メニュー (さいしょから / タイトルへ)" },
      ],
      touch: [
        { key: "スライド → はなす", action: "ペンを 引っぱって 発射" },
        { key: "画面の ◀ ▶", action: "見る 向きを かえる" },
        { key: "縦向き・横向き", action: "どちらでも あそべるよ" },
      ],
    },
    age: "小学生〜", players: "1人", updated: "2026/12/28",
  },
];
