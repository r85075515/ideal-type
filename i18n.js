/*
 * i18n.js — bilingual UI strings (English / Traditional Chinese).
 * Static page text uses [data-i18n] (textContent) or [data-i18n-html]
 * (innerHTML) attributes; app.js dynamic strings go through
 * window.i18nT(key, vars) and attribute values through window.i18nTV(v).
 * Language persists in localStorage; default follows the browser.
 */
(function () {
  'use strict';

  var DICT = {
    en: {
      badgeAi: 'AI-generated content',
      pageTitle: 'Ideal Type Finder — Find your type in 30 picks',
      toggleLabel: '繁中',
      h1: 'Find {label} — by choosing, not describing.',
      audienceLabel: 'your ideal woman',
      lede: "Most people can't describe their type. But you know it when you see it. We show you two faces at a time. You pick the one you like more. That's it.",
      step1: '<strong>Pick, left or right.</strong> Up to 30 quick rounds of two faces. You can stop and see your result after 15.',
      step2: '<strong>We learn your taste.</strong> Every pick trains a personal preference model — no forms, no sliders.',
      step3: '<strong>Meet your ideal type.</strong> Get a free watermarked preview of the face your picks point to.',
      step4: '<strong>Want it in HD?</strong> Unlock the high-resolution version plus 3 variations for <strong>$6.99</strong>, one time.',
      audienceNote: 'This round of testing is for people looking for their ideal woman. All faces are AI-generated adults (18+).',
      startBtn: 'Start picking →',
      microFree: 'Free to play · No sign-up · No photo upload — ever',
      aiDisclosure: 'All faces and the generated preview are AI-generated. No real people, no user photos are uploaded or used.',
      disclosureEvents: 'Anonymous usage events (page view, completion, checkout click) are collected to measure the test; see the privacy policy.',
      roundLabel: 'Round {r} of {n}',
      tasteStability: 'Taste stability: ',
      quizPrompt: 'Which face is closer to {label}?',
      audiencePrompt: 'Answer honestly — there are no wrong picks.',
      vsText: 'or',
      skipBtn: 'Neither — skip',
      earlyBtn: 'See my result now →',
      quizMicro: 'Tap a face to vote. Fast tapping is fine — your picks still count.',
      resultH2: 'Your ideal type, according to your picks',
      keptChoosing: 'What you kept choosing',
      summaryEmpty: 'Not enough picks to summarize — your taste stayed broad.',
      summaryLine: 'picked +{p}% more than the pool average',
      resultMeta: 'Based on {n} picks · Confidence: {c} · Finished by: {r}',
      conf_High: 'High', conf_Medium: 'Medium',
      finish_converged: 'your taste converged', finish_max_rounds: 'all rounds played', finish_manual_early: 'you chose to finish early',
      yourPreview: 'Your preview',
      watermark: 'PREVIEW · AI-GENERATED',
      paywallH3: 'Unlock the full version — ${price}',
      payLi1: 'High-resolution version, no watermark',
      payLi2: 'Plus 3 variations of your ideal type',
      payLi3: 'One-time payment. No subscription.',
      payBtn: 'Unlock for ${price} →',
      payNoteLive: 'Secure checkout by Stripe. We email your HD version + 3 variations to your checkout email after payment.',
      payNoteProto: 'Prototype: no payment link is configured yet, so checkout is disabled in this build.',
      variantsH3: 'Your 3 variations would be based on these close matches',
      variantsNote: 'In the live flow, your HD version + 3 variations are produced after payment and delivered by email.',
      wlH3: 'Want her as your own custom model?',
      wlText: 'One-on-one custom character models are in the works — not on sale yet. Join the list and we will email you when commissions open.',
      wlPlaceholder: 'your@email.com', wlBtn: 'Join the list',
      wlDone: 'You are on the list — we will be in touch when commissions open.',
      wlBad: 'Please enter a valid email address.',
      restartBtn: 'Start over',
      exportBtn: 'Export event log (JSON)',
      shareCardBtn: 'Save share card',
      shareCardTitle: 'My Ideal Type Profile',
      footerBuild: 'Ideal Type Finder — a small AI preference test.',
      pvTitle: 'Privacy Policy — Ideal Type Finder',
      pvH1: 'Privacy Policy',
      pvUpdated: 'Last updated: October 30, 2026',
      pvH_test: 'What this test does',
      pvP_test: 'Ideal Type Finder is a small preference test. You pick between pairs of AI-generated faces; the picking runs in your browser and works out which style of face you prefer.',
      pvH_collect: 'What we collect',
      pvLi1: '<strong>Anonymous usage events.</strong> To measure whether the test works, we receive anonymous events about how the test is used (for example: page viewed, quiz completed, checkout clicked) together with a random session id that changes every visit. Each event also carries how you first arrived: the campaign tags in the link you followed (utm_source, utm_medium, utm_campaign, utm_content, utm_term) and the referring site (address without its query string); this first-visit source is remembered in your browser\'s local storage. These usage events contain no name, no email address and nothing that identifies you. The only exception is the waitlist sign-up described below. Your individual picks are processed in your browser; the full event log also stays in your browser\'s local storage.',
      pvLi2: '<strong>No accounts, no uploads.</strong> We never ask you to create an account, and there is no way to upload your own photos. No real people\'s photos are used anywhere in this test.',
      pvLi3: '<strong>Payments.</strong> If you choose to buy the full result, payment is handled by Stripe on Stripe\'s own pages. We never see or store your card number. Stripe\'s handling of your payment data is covered by <a href="https://stripe.com/privacy">Stripe\'s privacy policy</a>.',
      pvLi4: '<strong>Basic hosting logs.</strong> This site is served by GitHub Pages, which may record standard server logs (such as IP address and browser type) as described in GitHub\'s privacy statement.',
      pvH_ai: 'AI-generated content',
      pvP_ai: 'Every face on this site, including any preview or delivered result, is AI-generated. No face depicts a real person.',
      pvH_waitlist: 'Waitlist emails',
      pvP_waitlist: 'If you join the custom-model waitlist, the email address you enter is sent through the same event collector as the usage events and stored, together with your session id, the face you were shown and your first-visit source, in the same private Google Sheet. We use it for one purpose only: notifying you if custom model commissions open. We never sell or share it, and you can ask us to delete it at any time via the contact below.',
      pvH_contact: 'Contact',
      pvP_contact: 'Questions about this policy or a purchase: reply to the email receipt you received from Stripe for your purchase, and we will get back to you.',
      pvBack: 'Back to the test',
      footerPrivacyLink: 'Privacy policy',
      footerHomeLink: '← Back to PlAIground Lab',
      themeToDark: '☾ Dark', themeToLight: '☀ Light',
      poolError: 'Could not load the face pool — please check your connection and reload.',
      dim_ethnicity: 'ethnicity', dim_age_segment: 'age', dim_face_shape: 'face shape', dim_temperament: 'temperament',
      dim_hair_color: 'hair color', dim_hair_style: 'hair style', dim_eye_shape: 'eye shape', dim_skin_tone: 'skin tone',
      attr: {}
    },
    'zh-Hant': {
      badgeAi: 'AI 生成內容',
      pageTitle: '理想型測驗 — 30 次二選一找到你的理想型',
      toggleLabel: '日本語',
      h1: '找到{label}——不用描述，用選的。',
      audienceLabel: '你的理想型女生',
      lede: '多數人說不出自己的理想型，但看到就知道。我們一次給你看兩張臉，你選比較喜歡的那一張，就這麼簡單。',
      step1: '<strong>二選一，左或右。</strong>最多 30 輪快速選擇，滿 15 輪後隨時可以停下來看結果。',
      step2: '<strong>我們學你的口味。</strong>每一次選擇都在訓練你的個人偏好模型——不用填表、不用拉滑桿。',
      step3: '<strong>見見你的理想型。</strong>免費獲得一張帶浮水印的預覽圖，就是你的選擇指向的那張臉。',
      step4: '<strong>想要高清版？</strong>一次性付費 <strong>$6.99</strong>，解鎖高解析版本＋3 張變化圖。',
      audienceNote: '本輪測試是給想找理想型女生的人。所有臉孔都是 AI 生成的成年人（18+）。',
      startBtn: '開始選擇 →',
      microFree: '免費玩 · 不用註冊 · 絕不上傳你的照片',
      aiDisclosure: '所有臉孔與生成的預覽圖都是 AI 生成。沒有真人，也不會上傳或使用你的照片。',
      disclosureEvents: '我們會收集匿名使用事件（瀏覽、完成、點擊結帳）來量測測試效果；詳見隱私政策。',
      roundLabel: '第 {r} 輪，共 {n} 輪',
      tasteStability: '口味穩定度：',
      quizPrompt: '哪一張臉更接近{label}？',
      audiencePrompt: '照直覺選——沒有錯誤答案。',
      vsText: '或',
      skipBtn: '都不喜歡，跳過',
      earlyBtn: '直接看我的結果 →',
      quizMicro: '點一張臉投票。點得快也沒關係——你的選擇都算數。',
      resultH2: '根據你的選擇，你的理想型是',
      keptChoosing: '你一直選的特徵',
      summaryEmpty: '選擇還不夠多，無法彙總——你的口味很廣。',
      summaryLine: '比平均多選了 +{p}%',
      resultMeta: '根據 {n} 次選擇 · 信心：{c} · 結束方式：{r}',
      conf_High: '高', conf_Medium: '中',
      finish_converged: '你的口味已收斂', finish_max_rounds: '玩滿全部輪次', finish_manual_early: '你選擇提早結束',
      yourPreview: '你的預覽',
      watermark: '預覽 · AI 生成',
      paywallH3: '解鎖完整版 — ${price}',
      payLi1: '高解析版本，沒有浮水印',
      payLi2: '再加 3 張你的理想型變化圖',
      payLi3: '一次性付款，不訂閱。',
      payBtn: '用 ${price} 解鎖 →',
      payNoteLive: '由 Stripe 安全結帳。付款後，我們會把高清版＋3 張變化圖寄到你結帳時填寫的信箱。',
      payNoteProto: '原型版：尚未設定付款連結，本版本結帳停用。',
      variantsH3: '你的 3 張變化圖會以這些接近的臉為基礎',
      variantsNote: '正式流程中，高清版＋3 張變化圖會在付款後製作，並寄到你的信箱。',
      wlH3: '想把她做成你的專屬模型？',
      wlText: '一對一客製人物模型正在開發中，尚未開賣。加入名單，開放委託時我們會第一時間用信箱通知你。',
      wlPlaceholder: '你的信箱', wlBtn: '加入名單',
      wlDone: '已加入名單，開放委託時會通知你。',
      wlBad: '請輸入有效的信箱。',
      restartBtn: '重新開始',
      exportBtn: '匯出事件紀錄 (JSON)',
      shareCardBtn: '下載結果圖卡',
      shareCardTitle: '我的理想型偏好圖卡',
      footerBuild: 'Ideal Type Finder —— 一個小小的 AI 偏好測驗。',
      pvTitle: '隱私政策 — Ideal Type Finder',
      pvH1: '隱私政策',
      pvUpdated: '最後更新：2026 年 10 月 30 日',
      pvH_test: '這個測驗做什麼',
      pvP_test: 'Ideal Type Finder 是一個小型偏好測驗。你在成對的 AI 生成臉孔之間做選擇；選擇在你的瀏覽器中進行，系統藉此推算你偏好的臉型風格。',
      pvH_collect: '我們收集什麼',
      pvLi1: '<strong>匿名使用事件。</strong>為了量測測驗效果，我們會收到匿名使用事件（例如：瀏覽頁面、完成測驗、點擊結帳），以及一個每次造訪隨機產生的工作階段編號。每個事件也會附上你第一次進站的來源：你點進來的連結上的活動標記（utm_source、utm_medium、utm_campaign、utm_content、utm_term）和來源網站（不含查詢字串的網址）；這個首次來源會記在你瀏覽器的本機儲存空間。這些使用事件不含姓名、電子郵件或任何可識別你身分的資訊；唯一的例外是下方說明的候補名單登記。你的個別選擇在瀏覽器中處理；完整事件紀錄同時保存在你瀏覽器的本機儲存空間。',
      pvLi2: '<strong>不註冊、不上傳。</strong>我們從不要求你建立帳號，也沒有任何上傳自己照片的管道。本測驗不使用任何真人的照片。',
      pvLi3: '<strong>付款。</strong>若你選擇購買完整結果，付款由 Stripe 在其自有頁面上處理。我們看不到、也不保存你的卡號。Stripe 對付款資料的處理受 <a href="https://stripe.com/privacy">Stripe 隱私政策</a>規範。',
      pvLi4: '<strong>基本主機紀錄。</strong>本站由 GitHub Pages 提供，GitHub 可能依其隱私聲明記錄標準伺服器日誌（例如 IP 位址與瀏覽器類型）。',
      pvH_ai: 'AI 生成內容',
      pvP_ai: '本站的每一張臉，包括預覽與交付的成果，都是 AI 生成。沒有任何一張臉描繪真實人物。',
      pvH_waitlist: '候補名單信箱',
      pvP_waitlist: '若你加入客製模型候補名單，你填寫的信箱會經由與使用事件相同的事件收集端點送出，並連同你的工作階段編號、你看到的臉孔與首次進站來源，存放在同一份私人 Google 試算表中。我們只會把它用於一個目的：在客製委託開放時通知你。我們不會出售或分享，你隨時可以透過下方聯絡方式要求刪除。',
      pvH_contact: '聯絡方式',
      pvP_contact: '對本政策或購買有疑問：回覆你從 Stripe 收到的購買收據郵件，我們會回覆你。',
      pvBack: '回到測驗',
      footerPrivacyLink: '隱私政策',
      footerHomeLink: '← 回 PlAIground Lab 入口',
      themeToDark: '☾ 深色', themeToLight: '☀ 淺色',
      poolError: '無法載入臉孔圖池——請檢查連線後重新整理。',
      dim_ethnicity: '族裔', dim_age_segment: '年齡', dim_face_shape: '臉型', dim_temperament: '氣質',
      dim_hair_color: '髮色', dim_hair_style: '髮型', dim_eye_shape: '眼型', dim_skin_tone: '膚色',
      attr: {
        'African': '非洲裔', 'East Asian': '東亞', 'European': '歐裔', 'Latina': '拉丁裔',
        'Middle Eastern / North African': '中東／北非', 'South Asian': '南亞', 'Southeast Asian': '東南亞',
        'diamond with prominent cheekbones': '菱形臉（顴骨明顯）', 'heart-shaped': '心形臉', 'long': '長臉',
        'oval': '鵝蛋臉', 'round': '圓臉', 'square with a defined jawline': '方臉（下顎線明顯）',
        'bold, distinctive': '野性／個性', 'calm, intellectual': '知性文藝', 'cool, elegant, high-fashion': '冷豔高級感',
        'innocent, girl-next-door': '清純鄰家', 'mature, confident': '成熟幹練', 'sweet, approachable': '甜美親和',
        'black': '黑髮', 'blonde': '金髮', 'dark brown': '深棕髮', 'medium-to-light brown': '中淺棕髮', 'reddish copper': '紅銅髮',
        'long straight center-parted, falling behind her shoulders': '中分長直髮', 'low bun': '低髮髻', 'low ponytail': '低馬尾',
        'almond-shaped': '杏眼', 'deep-set': '深邃眼窩', 'large round with visible double eyelids': '大圓眼（雙眼皮明顯）',
        'long narrow phoenix': '細長丹鳳眼', 'slightly downturned, gentle': '下垂無辜眼',
        'deep': '深膚色', 'fair': '淺膚色', 'light-medium': '中淺膚色', 'medium tan': '小麥膚色'
      }
    },
    'ja': {
      badgeAi: 'AI 生成コンテンツ',
      pageTitle: '理想タイプ診断 — 30回の二択で見つけるあなたの理想',
      toggleLabel: 'EN',
      h1: '{label}を見つけよう——説明ではなく、選ぶだけで。',
      audienceLabel: 'あなたの理想の女性',
      lede: '理想のタイプを言葉にするのは難しいもの。でも見れば直感でわかります。2枚の顔を見比べて好きな方を選ぶだけ。それだけです。',
      step1: '<strong>左右から直感で選択。</strong>最大30ラウンドの二択クイズ。15問以降はいつでも結果をチェックできます。',
      step2: '<strong>好みを自動学習。</strong>1回の選択ごとにあなたの好みモデルを更新——面倒なフォームやスライダーは不要です。',
      step3: '<strong>理想のタイプと出会う。</strong>選択から導き出された透かし入り無料プレビューを生成します。',
      step4: '<strong>高画質版が欲しいですか？</strong>買い切り <strong>$6.99</strong> で高解像度版＋バリエーション3枚をアンロック。',
      audienceNote: 'このテストは理想の女性像を探したい方向けです。表示される顔はすべて AI が生成した成人（18歳以上）です。',
      startBtn: '診断をはじめる →',
      microFree: 'プレイ無料 · 登録不要 · 写真アップロードなし',
      aiDisclosure: 'すべての顔画像とプレビューは AI 生成です。実在の人物は含まれず、あなたの写真も一切使用しません。',
      disclosureEvents: 'テスト改善のため匿名の利用イベント（閲覧・完了・チェックアウト押下）を収集します。詳細はプライバシーポリシーをご覧ください。',
      roundLabel: 'ラウンド {r} / {n}',
      tasteStability: '好みの安定度：',
      quizPrompt: 'どちらの顔が{label}に近いですか？',
      audiencePrompt: '直感で選んでください——正解・不正解はありません。',
      vsText: 'または',
      skipBtn: 'どちらもスキップ',
      earlyBtn: '今すぐ結果を見る →',
      quizMicro: '好きな顔をタップしてください。テンポよく選んでも正しく集計されます。',
      resultH2: 'あなたの選択から導かれた理想タイプ',
      keptChoosing: 'あなたがよく選んだ特徴',
      summaryEmpty: '特徴を絞り込むには選択数が少ないため、幅広い好みとして集計されました。',
      summaryLine: '全体平均より +{p}% 多く選択',
      resultMeta: '{n} 回の選択 · 信頼度：{c} · 終了理由：{r}',
      conf_High: '高', conf_Medium: '中',
      finish_converged: '好みが収束しました', finish_max_rounds: '全ラウンド完了', finish_manual_early: '途中で結果を表示',
      yourPreview: 'プレビュー画像',
      watermark: 'PREVIEW · AI 生成',
      paywallH3: '完全版をアンロック — ${price}',
      payLi1: '透かしなしの高解像度バージョン',
      payLi2: '理想タイプのバリエーション3枚付き',
      payLi3: 'サブスクなしの買い切り決済。',
      payBtn: '${price} でアンロック →',
      payNoteLive: 'Stripe による安全な決済です。お支払い後、登録メールアドレス宛に高画質版＋バリエーション3枚をお送りします。',
      payNoteProto: 'プロトタイプ版：決済リンク未設定のためチェックアウトは無効です。',
      variantsH3: 'バリエーション3枚はこれらの近似候補をもとに生成されます',
      variantsNote: '本番フローでは、お支払い確認後に高画質版＋3枚のバリエーションを生成してメールでお届けします。',
      wlH3: '彼女をあなた専用のカスタムモデルにしますか？',
      wlText: '1対1のカスタムキャラクター制作は現在準備中です。ウェイトリストに登録すると受付開始時にメールでお知らせします。',
      wlPlaceholder: 'your@email.com', wlBtn: '登録する',
      wlDone: '登録が完了しました。受付開始時にお知らせします。',
      wlBad: '有効なメールアドレスを入力してください。',
      restartBtn: '最初からやり直す',
      exportBtn: 'イベントログを書き出す (JSON)',
      shareCardBtn: '結果カードを保存',
      shareCardTitle: '私の理想タイプ診断カード',
      footerBuild: 'Ideal Type Finder —— 小さな AI 好み診断テスト。',
      pvTitle: 'プライバシーポリシー — Ideal Type Finder',
      pvH1: 'プライバシーポリシー',
      pvUpdated: '最終更新：2026年10月30日',
      pvH_test: 'このテストについて',
      pvP_test: 'Ideal Type Finder は AI 生成された2枚の顔写真から好みを選ぶテストです。選択はブラウザ内で処理され、好みのスタイルを推定します。',
      pvH_collect: '収集する情報',
      pvLi1: '<strong>匿名利用イベント。</strong>改善のため匿名の操作イベント（閲覧・完了・決済押下）とランダムなセッションIDを収集します。氏名やメール等の個人情報は含まれません（下記のウェイトリスト登録を除く）。',
      pvLi2: '<strong>アカウント不要・画像アップロードなし。</strong>会員登録や写真アップロード機能はありません。実在人物の写真も一切使用しません。',
      pvLi3: '<strong>お支払い。</strong>完全版購入時の決済は Stripe のページ上で処理され、当方がカード番号を閲覧・保存することはありません。<a href="https://stripe.com/privacy">Stripe プライバシーポリシー</a>をご確認ください。',
      pvLi4: '<strong>ホスティングログ。</strong>本サイトは GitHub Pages で配信されており、標準的なアクセスログが記録される場合があります。',
      pvH_ai: 'AI 生成コンテンツ',
      pvP_ai: '表示・納品されるすべての顔画像は AI によって生成されたものであり、実在の人物ではありません。',
      pvH_waitlist: 'ウェイトリストのメール',
      pvP_waitlist: 'カスタムモデル待機リストに入力されたメールアドレスは受付開始通知のみに使用し、第三者への販売・共有は行いません。',
      pvH_contact: 'お問い合わせ',
      pvP_contact: '本ポリシーまたはご購入に関するご質問は、Stripe の領収書メールへの返信にてお問い合わせください。',
      pvBack: 'テストに戻る',
      footerPrivacyLink: 'プライバシーポリシー',
      footerHomeLink: '← PlAIground Lab トップへ',
      themeToDark: '☾ ダーク', themeToLight: '☀ ライト',
      poolError: '顔画像プールを読み込めませんでした。接続を確認して再読み込みしてください。',
      dim_ethnicity: 'ルーツ', dim_age_segment: '年齢層', dim_face_shape: '輪郭', dim_temperament: '雰囲気',
      dim_hair_color: '髪色', dim_hair_style: '髪型', dim_eye_shape: '目元', dim_skin_tone: '肌トーン',
      attr: {
        'African': 'アフリカ系', 'East Asian': '東アジア系', 'European': 'ヨーロッパ系', 'Latina': 'ラテン系',
        'Middle Eastern / North African': '中東・北アフリカ系', 'South Asian': '南アジア系', 'Southeast Asian': '東南アジア系',
        'diamond with prominent cheekbones': 'ひし形（頬骨くっきり）', 'heart-shaped': 'ハート型', 'long': '面長',
        'oval': '卵型', 'round': '丸顔', 'square with a defined jawline': 'ベース型（輪郭シャープ）',
        'bold, distinctive': 'クール・個性的', 'calm, intellectual': '知的・落ち着いた雰囲気', 'cool, elegant, high-fashion': 'エレガント・モード系',
        'innocent, girl-next-door': 'ピュア・親しみやすい', 'mature, confident': '大人・凛とした雰囲気', 'sweet, approachable': '甘い・優しい雰囲気',
        'black': '黒髪', 'blonde': 'ブロンド', 'dark brown': 'ダークブラウン', 'medium-to-light brown': 'ライトブラウン', 'reddish copper': 'カッパーレッド',
        'long straight center-parted, falling behind her shoulders': 'センターパートロング', 'low bun': 'ローシニヨン', 'low ponytail': 'ローポニーテール',
        'almond-shaped': 'アーモンドアイ', 'deep-set': '彫りの深い目元', 'large round with visible double eyelids': 'ぱっちり二重',
        'long narrow phoenix': '切れ長の目元', 'slightly downturned, gentle': '垂れ目・優しい印象',
        'deep': 'ディープトーン', 'fair': '色白', 'light-medium': 'ナチュラルライト', 'medium tan': 'ヘルシー小麦肌'
      }
    }
  };

  var LS_KEY = 'idealtype_lang';
  var lang = 'en';
  try {
    var browserLang = (navigator.language || 'en').toLowerCase();
    lang = localStorage.getItem(LS_KEY) ||
      (browserLang.indexOf('zh') === 0 ? 'zh-Hant' : (browserLang.indexOf('ja') === 0 ? 'ja' : 'en'));
  } catch (e) { /* keep default */ }
  if (!DICT[lang]) lang = 'en';

  function dict() { return DICT[lang]; }
  function t(key, vars) {
    if (typeof key !== 'string') return '';
    var s = dict()[key] || DICT.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function tv(value) { return (dict().attr && dict().attr[value]) || value; }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), { label: t('audienceLabel'), price: window.M0_CONFIG ? window.M0_CONFIG.priceUSD.toFixed(2) : '6.99' });
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'), { label: t('audienceLabel') });
    });
    document.querySelectorAll('[data-audience-label]').forEach(function (el) { el.textContent = t('audienceLabel'); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    var toggle = document.getElementById('lang-toggle');
    if (toggle) toggle.textContent = t('toggleLabel');
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem(LS_KEY, next); } catch (e) { /* ignore */ }
    applyI18n();
    document.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang: lang } }));
  }

  window.i18nT = t;
  window.i18nTV = tv;
  window.i18nLang = function () { return lang; };
  window.applyI18n = applyI18n;

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      var order = ['en', 'zh-Hant', 'ja'];
      toggle.addEventListener('click', function () {
        var next = order[(order.indexOf(lang) + 1) % order.length];
        setLang(next);
      });
    }
    applyI18n();
  });
})();
