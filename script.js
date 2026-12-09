/* =====================================================================
   ALL YOUR CONTENT LIVES HERE. Change text, photos and links in CONTENT.
   Empty values ("") are hidden or shown as a placeholder until you fill them.
   ===================================================================== */
const CONTENT = {
  name: "BuzzPop",
  roles: "AI 영상 · 쇼핑 쇼츠 · 영화 드라마 숏폼 제작 · 롱폼 제작",
  cardRole: "AI 영상 · 숏폼 · 롱폼",                      // short job title on the ID card
  cardCode: "ID · 2026 · BP-01",
  tagline: "입소문 나는 영상, BuzzPop이 만듭니다.",
  strapText: "AI VIDEO • SHORTS • LONG-FORM • BUZZPOP • ",

  // software badges: capcut, typecast (ae, pr, ps, ai, davinci 도 쓸 수 있음)
  tools: ["pr", "ps", "capcut", "typecast"],
  skills: ["AI 영상", "쇼핑 쇼츠", "영화·드라마 숏폼", "롱폼 제작", "자막 · 편집"],

  aboutTitle: "입소문 나는 영상을 만듭니다.",
  about: "BuzzPop은 AI 영상, 쇼핑 쇼츠, 영화·드라마 숏폼과 롱폼을 만드는 영상 제작자입니다. 기획부터 편집까지 한 번에, 보는 사람이 끝까지 보게 되는 영상을 목표로 합니다.",
  strengths: ["AI 영상", "숏폼 · 롱폼", "쇼핑 쇼츠"],

  photos: {
    card: "assets/card-photo.webp", // 명함 사진 (칸 214x193 → 642x579 로 미리 줄임)
    normal: "assets/me-front.webp", // About photo, normal version
    hero: "assets/me-mask.webp",    // About photo, Venom version (same size and framing as normal)
  },

  // 작업물: 구글 드라이브 폴더 카드 ("drive" 칸). 유튜브 영상이면 "url" 칸에 링크를 넣으면 썸네일 재생 카드가 됩니다.
  longForm: [
    { title: "AI 영상 작업물", meta: "Google Drive 폴더", drive: "https://drive.google.com/drive/folders/1P1i24B9g29LB0NZ_-57-lVNJ_AVmAWng?usp=sharing" },
  ],
  shorts: [
    { title: "연예인 쇼핑 쇼츠", meta: "Google Drive 폴더", drive: "https://drive.google.com/drive/folders/1HtRkTFAUYrJT6D4He0aoj6uU0zVh_c8e?usp=drive_link" },
  ],

  steps: [
    { title: "훅", text: "처음 3초, 계속 보게 만드는 장면부터 잡습니다." },
    { title: "기획 · 구성", text: "한 컷 한 컷이 다음 컷으로 이어지게 흐름을 짭니다." },
    { title: "영상 · 사운드", text: "AI 영상과 자막, 소리를 한 박자로 맞춥니다." },
    { title: "마무리 · 납품", text: "색과 소리를 다듬고 플랫폼에 맞게 내보냅니다." },
  ],

  contactLine: "작업 문의는 언제든 연락 주세요.",
  email: "jellysoft00@gmail.com",
  form: "https://forms.gle/JuBP3RWA7Zo4UAQg7",   // 문의 폼 (구글 폼) — 아래 inquiryUrl 이 비어 있을 때 쓰는 길
  inquiryUrl: "https://script.google.com/macros/s/AKfycbyT1oI3vy9CfIY7hwNhdX03F6pstm_-yPln_bdLaOliFSi_gkopGQ7cS8vGUPJSiO4k/exec",   // 앱스스크립트 웹앱 주소(…/exec). 넣으면 사이트 안 문의 창이 켜지고 이름·연락처·내용·첨부가 구글 드라이브로 들어온다
  kakao: "https://open.kakao.com/o/slyiYXrh",
  kakaoDisplay: "카카오톡",
  phone: "050405513687",        // 안심번호 · 숫자만 (+82 를 붙이면 전화가 안 걸려서 국내 번호 그대로)
  phoneDisplay: "0504-0551-3687",
  telegram: "https://t.me/goldie3640",
  telegramDisplay: "텔레그램",

  collabLabel: "함께 해요",
  gooButton: false,         // true = 3D 액체 버튼(원본 효과) · false = 깔끔한 파랑 알약 버튼
  collabLink: "#contact",   // on the contact section, a click opens the Kakao chat instead
};

/* ---------- 다국어 (KO · EN · JA) ----------
   처음 열면 한국어로 열리고, 오른쪽 위 KO / EN / JA 버튼으로 바꿀 수 있다.
   고른 언어는 브라우저에 기억한다. 주소 뒤에 ?lang=ja 처럼 붙여도 된다.
   연락처 · 드라이브 링크 · 이미지는 세 언어가 같다. 문구만 아래에서 고친다. */
const LANG_PACKS = {
  ko: {
    ui: {
      title: "BuzzPop | AI 영상·쇼츠·숏폼·롱폼 제작 포트폴리오",
      desc: "AI 영상, 쇼핑 쇼츠, 영화·드라마 숏폼, 롱폼 영상 제작 포트폴리오. 기획부터 편집까지 한 번에 — 작업물을 확인하고 카카오톡·문의 폼으로 의뢰하세요.",
      skip: "작업물로 건너뛰기", nav_aria: "메인 메뉴", nav_work: "작업", nav_process: "과정", nav_about: "소개", nav_cta: "문의하기",
      badge: "작업 문의 받는 중", cta1: "작업물 보기", cta2: "문의하기", tools_aria: "사용 프로그램",
      card_aria: "명함 카드. 끌어서 움직일 수 있어요.", hint: "카드를 잡아 보세요 ↑", strip_aria: "분야",
      work1_label: "01 — 작업물", work1_h2: "끝까지 보게 만드는 영상.", prev_work: "이전 작업물", next_work: "다음 작업물",
      work2_label: "01 — 작업물 · 쇼츠", work2_h2: "스크롤을 멈추게 하는 쇼츠.", prev_short: "이전 쇼츠", next_short: "다음 쇼츠",
      process_label: "02 — 작업 과정", process_h2: "영상이 완성되는 과정.",
      showcase_cap: "AI 영상 릴 · 눌러서 재생", about_label: "03 — 소개", strengths_aria: "강점",
      contact_label: "04 — 문의", contact_title: "팡팡 터지는 영상 같이 만들어 볼까요!",
      banner_alt: "BuzzPop · 숏폼 · 롱폼 광고 대행 명함",
      footer_credit: "템플릿: brazilsingh (MIT)", venom_title: "함께 해요 버튼",
      drive_go: "작업물 보러 가기", drive_open: (t) => `${t} 열기 (새 창)`,
      genres_aria: "장르", folder_all: "드라이브 폴더 전체 보기", play: (t) => `${t} 재생`, inq_title: "문의 남기기", inq_sub: "남겨 주시면 확인 후 연락드릴게요.", inq_name: "이름", inq_phone: "연락처", inq_phone_ph: "010-0000-0000", inq_msg: "문의 내용", inq_msg_ph: "어떤 영상을 만들고 싶으신가요? (분야, 길이, 일정 등)", inq_files: "첨부 서류 (선택)", inq_files_hint: "PDF · 문서 · 이미지 · ZIP / 파일당 10MB, 최대 5개(합계 15MB)", inq_consent: "위 내용을 확인했으며 개인정보 수집·이용에 동의합니다.", inq_submit: "보내기", inq_sending: "보내는 중…", inq_close: "닫기", inq_ok_title: "문의가 접수되었어요", inq_ok_text: "남겨 주신 연락처로 확인 후 연락드릴게요. 급하시면 카카오톡으로도 남겨 주세요.", inq_done_close: "닫기", inq_kakao: "카카오톡으로도 문의", inq_need: "이름, 연락처, 문의 내용을 입력해 주세요.", inq_phone_bad: "연락처를 다시 확인해 주세요.", inq_file_type: "허용되지 않는 파일 형식이에요: ", inq_file_big: "파일이 너무 커요(파일당 10MB, 합계 15MB): ", inq_file_many: "파일은 최대 5개까지 첨부할 수 있어요.", inq_consent_need: "개인정보 수집·이용에 동의해 주세요.", inq_err_send: "전송하지 못했어요. 잠시 뒤 다시 시도하시거나 카카오톡으로 문의해 주세요.", inq_remove: "삭제", pv_sum: "개인정보 수집·이용 안내", pv_purpose_k: "수집·이용 목적", pv_purpose: "문의 확인 및 답변, 상담·견적 진행", pv_items_k: "수집 항목", pv_items: "이름, 연락처, 이메일(선택), 문의 내용, 첨부 파일(선택)", pv_keep_k: "보유·이용 기간", pv_keep: "문의 처리가 끝나면 지체 없이 파기합니다. 다만 법령에 따라 보존해야 하는 경우는 그 기간 동안 보관합니다.", pv_refuse_k: "동의 거부 권리", pv_refuse: "동의를 거부할 수 있습니다. 거부하면 이 문의 창으로는 접수할 수 없으며, 카카오톡·텔레그램·이메일로 문의하실 수 있습니다.", pv_store_k: "보관 장소", pv_store: "운영자의 Google 계정(드라이브·스프레드시트·Gmail). 접수 알림 일부는 운영자의 Telegram으로 전송됩니다. 두 서비스의 서버는 국외에 있을 수 있습니다.", pv_link: "개인정보 처리방침 보기", pv_link2: "개인정보 처리방침", inq_email: "이메일 (선택)", inq_email_ph: "name@example.com", inq_email_bad: "이메일 주소를 다시 확인해 주세요.", form_btn: "문의하기", k_kakao: "카카오톡", k_telegram: "텔레그램", k_phone: "연락처", k_email: "이메일", copy: "복사", copied: "이메일을 복사했어요",
    },
  },
  en: {
    content: {
      roles: "AI Video · Shopping Shorts · Movie & Drama Short-form · Long-form Production",
      cardRole: "AI Video · Short · Long-form",
      name: "BuzzPop",
      strapText: "AI VIDEO • SHORTS • LONG-FORM • BUZZPOP • ",
      cardCode: "ID · 2026 · BP-01",
      tagline: "Videos built to buzz. Made by BuzzPop.",
      skills: ["AI Video", "Shopping Shorts", "Movie & Drama Shorts", "Long-form", "Subtitles & Editing"],
      aboutTitle: "Videos worth talking about.",
      about: "BuzzPop makes AI video, shopping shorts, and short-form and long-form videos for movies and dramas. From planning to editing in one go, aiming for videos people watch to the end.",
      strengths: ["AI Video", "Short & Long-form", "Shopping Shorts"],
      longForm: [{ title: "AI Video Work", meta: "Google Drive folder" }],
      shorts: [{ title: "Celebrity Shopping Shorts", meta: "Google Drive folder" }],
      steps: [
        { title: "Hook", text: "We start with the first three seconds that keep people watching." },
        { title: "Plan & structure", text: "We shape the flow so every cut leads into the next." },
        { title: "Video & sound", text: "AI video, subtitles and sound, matched beat by beat." },
        { title: "Finish & delivery", text: "We polish color and sound, then export for each platform." },
      ],
      contactLine: "For project inquiries, feel free to reach out anytime.",
      kakaoDisplay: "KakaoTalk", telegramDisplay: "Telegram", 
      collabLabel: "Let’s collab",
    },
    ui: {
      title: "BuzzPop | AI Video, Shorts & Long-form Video Production Portfolio",
      desc: "Portfolio of BuzzPop: AI video, shopping shorts, movie & drama short-form and long-form video production. See the work and request a project via KakaoTalk or the inquiry form.",
      skip: "Skip to work", nav_aria: "Main menu", nav_work: "Work", nav_process: "Process", nav_about: "About", nav_cta: "Contact",
      badge: "Open for projects", cta1: "See my work", cta2: "Contact", tools_aria: "Software I use",
      card_aria: "ID card. You can drag it.", hint: "Grab the card ↑", strip_aria: "Fields",
      work1_label: "01 — Work", work1_h2: "Videos people watch to the end.", prev_work: "Previous work", next_work: "Next work",
      work2_label: "01 — Work · Shorts", work2_h2: "Shorts that stop the scroll.", prev_short: "Previous shorts", next_short: "Next shorts",
      process_label: "02 — Process", process_h2: "How a video comes together.",
      showcase_cap: "AI video reel · click to play", about_label: "03 — About", strengths_aria: "Strengths",
      contact_label: "04 — Contact", contact_title: "Let’s make videos that pop together!",
      banner_alt: "BuzzPop business card · short-form & long-form advertising agency",
      footer_credit: "Template: brazilsingh (MIT)", venom_title: "Collab button",
      drive_go: "View the work", drive_open: (t) => `Open ${t} (new window)`,
      genres_aria: "Genres", folder_all: "Open the full Drive folder", play: (t) => `Play ${t}`, inq_title: "Send an inquiry", inq_sub: "Leave your details and I will get back to you.", inq_name: "Name", inq_phone: "Phone", inq_phone_ph: "+82 10-0000-0000", inq_msg: "Message", inq_msg_ph: "What kind of video do you need? (genre, length, schedule…)", inq_files: "Attachments (optional)", inq_files_hint: "PDF · documents · images · ZIP / up to 10MB each, 5 files (15MB total)", inq_consent: "I have read the notice above and agree to the collection and use of my personal data.", inq_submit: "Send", inq_sending: "Sending…", inq_close: "Close", inq_ok_title: "Your inquiry was received", inq_ok_text: "I will contact you at the number you left. If it is urgent, message me on KakaoTalk too.", inq_done_close: "Close", inq_kakao: "Also message on KakaoTalk", inq_need: "Please fill in your name, phone and message.", inq_phone_bad: "Please check your phone number.", inq_file_type: "This file type is not allowed: ", inq_file_big: "File too large (10MB each, 15MB total): ", inq_file_many: "You can attach up to 5 files.", inq_consent_need: "Please agree to the use of your personal data.", inq_err_send: "Could not send. Please try again later or message me on KakaoTalk.", inq_remove: "Remove", pv_sum: "Personal data notice", pv_purpose_k: "Purpose", pv_purpose: "Checking and replying to your inquiry, consultation and quotation", pv_items_k: "Data collected", pv_items: "Name, phone number, email (optional), message, attachments (optional)", pv_keep_k: "Retention", pv_keep: "Deleted without delay once the inquiry is handled, unless the law requires it to be kept for a set period.", pv_refuse_k: "Right to refuse", pv_refuse: "You may refuse consent. If you do, you cannot submit through this form, but you can still reach me on KakaoTalk, Telegram or email.", pv_store_k: "Where it is stored", pv_store: "The operator's Google account (Drive, Sheets, Gmail). Part of each inquiry is also sent as a notification to the operator's Telegram. Both services' servers may be located outside Korea.", pv_link: "Read the privacy policy", pv_link2: "Privacy policy", inq_email: "Email (optional)", inq_email_ph: "name@example.com", inq_email_bad: "Please check your email address.", form_btn: "Contact us", k_kakao: "KakaoTalk", k_telegram: "Telegram", k_phone: "Phone", k_email: "Email", copy: "Copy", copied: "Email copied",
    },
  },
  ja: {
    content: {
      roles: "AI映像​ ·​ ​ショッピングショート​ ·​ ​映画・​ドラマ​ ​ショート動画制作​ ·​ ​長尺動画制作",
      cardRole: "AI映像​ ·​ ​ショート​ ·​ ​長尺",
      name: "バズる",
      strapText: "AI VIDEO • SHORTS • LONG-FORM • バズる • ",
      cardCode: "ID · 2026 · BZ-01",
      tagline: "バズる​映像を、​つくります。",
      skills: ["AI映像", "ショッピングショート", "映画・ドラマ ショート", "長尺動画", "字幕・編集"],
      aboutTitle: "話題に​なる​映像を​つくります。",
      about: "「バズる」は、​AI映像、​ショッピングショート、​映画・​ドラマの​ショート動画と​長尺動画を​制作​しています。​企画から​編集まで​一括で、​最後まで​見たく​なる​映像を​目指します。",
      strengths: ["AI映像", "ショート・長尺", "ショッピングショート"],
      longForm: [{ title: "AI映像の制作物", meta: "Google​ ​Drive​ ​フォルダ" }],
      shorts: [{ title: "芸能人ショッピングショート", meta: "Google​ ​Drive​ ​フォルダ" }],
      steps: [
        { title: "フック", text: "最初の​3秒、​見​続けたく​なる​場面から​組み立てます。" },
        { title: "企画・構成", text: "ひとつ​ひとつの​カットが​次へ​自然に​つながる​流れを​つくります。" },
        { title: "映像・サウンド", text: "AI映像と​字幕、​音を​ひと拍子に​合わせます。" },
        { title: "仕上げ・納品", text: "色と​音を​整え、​各プラットフォームに​合わせて​書き出します。" },
      ],
      contactLine: "お仕事の​ご相談は、​いつでも​お気軽に​ご連絡​ください。",
      kakaoDisplay: "カカオトーク", telegramDisplay: "テレグラム",
      collabLabel: "一緒に作ろう",
    },
    ui: {
      title: "バズる | AI映像・ショート動画・長尺動画制作ポートフォリオ",
      desc: "AI映像、ショッピングショート、映画・ドラマのショート動画、長尺動画の制作ポートフォリオ。企画から編集まで一括対応。作品をご覧のうえ、カカオトークまたはフォームからご依頼ください。",
      skip: "作品へスキップ", nav_aria: "メインメニュー", nav_work: "制作", nav_process: "流れ", nav_about: "紹介", nav_cta: "お問い合わせ",
      badge: "ご依頼受付中", cta1: "作品を見る", cta2: "お問い合わせ", tools_aria: "使用ソフト",
      card_aria: "IDカード。ドラッグして動かせます。", hint: "カードを​つかんでみて​ ↑", strip_aria: "分野",
      work1_label: "01 — 制作物", work1_h2: "最後まで​見たく​なる​映像。", prev_work: "前の作品", next_work: "次の作品",
      work2_label: "01​ —​ ​制作物​ ·​ ​ショート", work2_h2: "スクロールを​止める​ショート。", prev_short: "前のショート", next_short: "次のショート",
      process_label: "02​ —​ ​制作の​流れ", process_h2: "映像が​完成​するまで。",
      showcase_cap: "AI映像リール​ ·​ ​クリックで​再生", about_label: "03 — 紹介", strengths_aria: "強み",
      contact_label: "04​ —​ ​お問い合わせ", contact_title: "一緒に​バズる​映像、​つくりませんか！",
      banner_alt: "バズる（BuzzPop）· ショート・長尺動画の広告代行 名刺",
      footer_credit: "テンプレート: brazilsingh (MIT)", venom_title: "コラボボタン",
      drive_go: "作品を見る", drive_open: (t) => `${t}を開く（新しいウィンドウ）`,
      genres_aria: "ジャンル", folder_all: "Googleドライブの​フォルダを​開く", play: (t) => `${t}を再生`, inq_title: "お問い合わせ", inq_sub: "内容を​送っていただければ、​確認​して​ご連絡​します。", inq_name: "お名前", inq_phone: "電話番号", inq_phone_ph: "+82 10-0000-0000", inq_msg: "お問い合わせ内容", inq_msg_ph: "どんな​映像を​ご希望ですか？​（ジャンル、​長さ、​スケジュールなど）", inq_files: "添付資料（任意）", inq_files_hint: "PDF・​文書・​画像・​ZIP​ /​ ​1ファイル10MBまで、​最大5つ​（合計15MB）", inq_consent: "上記の​内容を​確認​し、​個人情報の​収集・​利用に​同意​します。", inq_submit: "送信", inq_sending: "送信中…", inq_close: "閉じる", inq_ok_title: "お問い合わせを​受け付けました", inq_ok_text: "ご記入の​電話番号に​確認の​うえ​ご連絡​します。​お急ぎの​場合は​カカオトークからも​ご連絡​ください。", inq_done_close: "閉じる", inq_kakao: "カカオトークでも​連絡", inq_need: "お名前・​電話番号・​内容を​入力​してください。", inq_phone_bad: "電話番号を​ご確認​ください。", inq_file_type: "使用​できない​ファイル形式です:​ ", inq_file_big: "ファイルが​大き​すぎます​（1つ​10MB、​合計15MB）:​ ", inq_file_many: "添付​できるのは​最大5つまでです。", inq_consent_need: "個人情報の​取り扱いに​同意​してください。", inq_err_send: "送信​できませんでした。​しばらく​してから​もう​一度​お試し​いただくか、​カカオトークから​ご連絡​ください。", inq_remove: "削除", pv_sum: "個人情報の​取り扱いに​ついて", pv_purpose_k: "利用目的", pv_purpose: "お問い合わせの​確認・​ご返信、​ご相談・​お見積もりの​対応", pv_items_k: "取得する情報", pv_items: "お名前、​電話番号、​メールアドレス​（任意）、​お問い合わせ内容、​添付ファイル​（任意）", pv_keep_k: "保有期間", pv_keep: "対応が​完了​した​後、​遅滞​なく​破棄​します。​ただし、​法令に​より​保存が​必要な​場合は​その​期間保管​します。", pv_refuse_k: "同意を拒否する権利", pv_refuse: "同意を​拒否​できます。​拒否​した​場合、​この​フォームからは​送信​できませんが、​カカオトーク・​テレグラム・​メールで​ご連絡​いただけます。", pv_store_k: "保管場所", pv_store: "運営者の​Googleアカウント​（ドライブ・​スプレッドシート・​Gmail）。​受付通知の​一部は​運営者の​Telegramにも​送信​されます。​両サービスの​サーバーは​韓国国外に​ある​場合が​あります。", pv_link: "プライバシーポリシーを​見る", pv_link2: "プライバシーポリシー", inq_email: "メールアドレス​（任意）", inq_email_ph: "name@example.com", inq_email_bad: "メールアドレスを​ご確認​ください。", form_btn: "お問い合わせ", k_kakao: "カカオトーク", k_telegram: "テレグラム", k_phone: "電話", k_email: "メール", copy: "コピー", copied: "メールアドレスを​コピー​しました",
    },
  },
};
const SUPPORTED = ["ko", "en", "ja"];
const pickLang = () => {
  const q = new URLSearchParams(location.search).get("lang");
  const qq = q === "jp" ? "ja" : q;   // ?lang=jp 도 일본어
  if (SUPPORTED.includes(qq)) { try { localStorage.setItem("lang", qq); } catch {} return qq; }
  let s = null; try { s = localStorage.getItem("lang"); } catch {}
  if (SUPPORTED.includes(s)) return s;
  return "ko";   // 처음 열면 한국어 (브라우저 언어는 따르지 않는다 · EN / JA 는 오른쪽 위 버튼으로)
};
const LANG = pickLang();
const UI = LANG_PACKS[LANG].ui;
{
  const { longForm, shorts, ...rest } = LANG_PACKS[LANG].content || {};
  Object.assign(CONTENT, rest);
  if (longForm) CONTENT.longForm = CONTENT.longForm.map((v, i) => ({ ...v, ...(longForm[i] || {}) }));
  if (shorts) CONTENT.shorts = CONTENT.shorts.map((v, i) => ({ ...v, ...(shorts[i] || {}) }));
}

/* ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
};
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Fill the page ---------- */
document.querySelectorAll("[data-c]").forEach((n) => { const v = CONTENT[n.dataset.c]; if (v) n.textContent = v; });
document.documentElement.lang = LANG;
document.title = UI.title;
[["meta[name=description]", UI.desc], ["meta[property='og:title']", UI.title], ["meta[property='og:description']", UI.desc], ["meta[name='twitter:title']", UI.title], ["meta[name='twitter:description']", UI.desc]]
  .forEach(([q, v]) => { const m = document.querySelector(q); if (m) m.setAttribute("content", v); });
document.querySelectorAll("[data-t]").forEach((n) => { const v = UI[n.dataset.t]; if (typeof v === "string") n.textContent = v; });
document.querySelectorAll("[data-t-aria]").forEach((n) => { const v = UI[n.dataset.tAria]; if (v) n.setAttribute("aria-label", v); });
document.querySelectorAll("a#pvLink, a.footer__pv").forEach((a) => { a.href = "privacy.html?lang=" + LANG; });
document.querySelectorAll("[data-t-ph]").forEach((n) => { const v = UI[n.dataset.tPh]; if (v) n.setAttribute("placeholder", v); });
document.querySelectorAll("[data-t-alt]").forEach((n) => { const v = UI[n.dataset.tAlt]; if (v) n.setAttribute("alt", v); });
document.querySelectorAll("[data-t-title]").forEach((n) => { const v = UI[n.dataset.tTitle]; if (v) n.setAttribute("title", v); });
document.querySelectorAll(".lang button").forEach((b) => {
  b.setAttribute("aria-pressed", String(b.dataset.lang === LANG));
  b.addEventListener("click", () => {
    if (b.dataset.lang === LANG) return;
    try { localStorage.setItem("lang", b.dataset.lang); sessionStorage.setItem("langSwitch", "1"); } catch {}
    const u = new URL(location.href); u.searchParams.set("lang", b.dataset.lang); location.assign(u);
  });
});
$("#year").textContent = new Date().getFullYear();
const TOOL_LOGOS = {
  ae: { name: "Adobe After Effects", tile: ["#00005b", "#d291ff"], txt: "Ae" },
  pr: { name: "Adobe Premiere Pro", img: "assets/tool-pr.webp", tile: ["#00005b", "#9999ff"], txt: "Pr" },
  ps: { name: "Adobe Photoshop", img: "assets/tool-ps.webp", tile: ["#001e36", "#31a8ff"], txt: "Ps" },
  ai: { name: "Adobe Illustrator", tile: ["#330000", "#ff9a00"], txt: "Ai" },
  capcut: { name: "CapCut Pro", img: "assets/tool-capcut.webp", tile: ["#241f35", "#d9d2f5"], txt: "Cc" },
  typecast: { name: "Typecast", img: "assets/tool-typecast.webp", tile: ["#a78bfa", "#1a1030"], txt: "Tc" },
  davinci: { name: "DaVinci Resolve", svg: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#14171c"/><circle cx="20" cy="14.5" r="7" fill="#e64b3b" opacity=".92"/><circle cx="14" cy="24.5" r="7" fill="#3cb878" opacity=".92"/><circle cx="26" cy="24.5" r="7" fill="#2f8fe0" opacity=".92"/></svg>' },
};
CONTENT.tools.forEach((k) => {
  const t = TOOL_LOGOS[k];
  if (!t) return;
  const li = el("li", "tool", t.img ? `<img class="tool__img" src="${t.img}" alt="" width="40" height="40" decoding="async">` : t.svg || `<span class="tool__tile" style="background:${t.tile[0]};color:${t.tile[1]};border-color:${t.tile[1]}">${t.txt}</span>`);
  li.title = t.name; li.setAttribute("aria-label", t.name);
  $("#tools").append(li);
});
CONTENT.strengths.forEach((t) => $("#strengths").append(el("li", null, esc(t))));
CONTENT.steps.forEach((s) => $("#steps").append(el("li", null, `<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>`)));
{ // skills strip: words alternate two styles, a spinning star between them; 4 copies so the loop is seamless
  const strip = $("#strip");
  const star = '<svg class="strip__star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"/></svg>';
  const group = CONTENT.skills.map((s, i) => `<span class="strip__word${i % 2 ? " strip__word--alt" : ""}">${esc(s)}</span>${star}`).join("");
  strip.innerHTML = [0, 1, 2, 3].map((n) => `<div class="strip__group"${n ? ' aria-hidden="true"' : ""}>${group}</div>`).join("");
}

/* ---------- Work rails ---------- */
function ytId(url) {
  if (!url) return "";
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : "";
}
function buildRail(list, railEl, isShort) {
  list.forEach((v, i) => {
    if (v.drive) {
      const a = el("a", "vid__media vid__drive");
      a.href = v.drive; a.target = "_blank"; a.rel = "noopener"; a.dataset.cursor = "";
      a.setAttribute("aria-label", UI.drive_open(v.title));
      a.innerHTML = `<span class="vid__drive-tag">GOOGLE DRIVE</span><strong>${esc(v.title)}</strong><span class="vid__drive-go">${esc(UI.drive_go)} ${ICON.out}</span>`;
      const f = el("figure", "vid");
      f.append(a);
      f.append(el("figcaption", null, `${esc(v.title)}<small>${esc(v.meta || "")}</small>`));
      railEl.append(f);
      return;
    }
    const id = ytId(v.url);
    const fig = el("figure", "vid");
    const media = el("button", "vid__media");
    media.type = "button";
    if (id) {
      media.setAttribute("aria-label", `Play ${v.title}`);
      media.dataset.cursor = "";
      // YouTube answers a missing thumbnail with a tiny 120×90 grey image (not an error), so check the size
      const tries = isShort ? ["oardefault", "hq720", "hqdefault"] : ["maxresdefault", "hq720", "hqdefault"];
      media.innerHTML = `<img alt="" loading="lazy" decoding="async" width="480" height="${isShort ? 854 : 270}"><span class="vid__play">${ICON.play}</span>`;
      const img = media.querySelector("img");
      let t = 0;
      const next = () => { if (t < tries.length) img.src = `https://i.ytimg.com/vi/${id}/${tries[t++]}.jpg`; };
      img.addEventListener("load", () => { if (img.naturalWidth <= 120) next(); });
      img.addEventListener("error", next);
      next();
      media.addEventListener("click", () => {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
        f.title = v.title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
        const box = el("div", "vid__media");
        box.append(f);
        media.replaceWith(box);
        f.focus();
      }, { once: true });
    } else {
      media.disabled = true;
      media.setAttribute("aria-label", `${v.title}: video coming soon`);
      media.innerHTML = `<span class="vid__ph"><span>${isShort ? "9:16" : "16:9"}</span><span>Video ${i + 1} · add link</span></span>`;
    }
    fig.append(media);
    fig.append(el("figcaption", null, `${esc(v.title)}<small>${esc(v.meta || "")}</small>`));
    railEl.append(fig);
  });
}
/* ---------- 영상 재생 창: 드라이브 플레이어는 폭이 좁으면 화면이 한쪽으로 밀려 까맣게 보여서 큰 창에서 재생한다.
   · yt(유튜브 영상 번호)가 있으면 유튜브로 바로 재생(빠름) · 없으면 드라이브 미리보기
   · 카드에 마우스를 올리면(폰은 누르는 순간) 드라이브 플레이어를 미리 불러 와서 클릭했을 때 덜 기다리게 한다 ---------- */
const player = (() => {
  let dlg = null, ready = null;
  const ensure = () => {
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.className = "player";
    dlg.innerHTML = '<button type="button" class="player__x" aria-label=""></button><div class="player__box"></div>';
    dlg.querySelector(".player__x").textContent = "×";
    document.body.append(dlg);
    dlg.addEventListener("close", () => { dlg.querySelector(".player__box").innerHTML = ""; ready = null; });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.querySelector(".player__x").addEventListener("click", () => dlg.close());
    return dlg;
  };
  const size = (box, vert) => {
    const vw = innerWidth, vh = innerHeight;
    let w, h;
    if (vert) { h = Math.min(vh * 0.86, 860, (vw * 0.94) * 16 / 9); w = Math.round(h * 9 / 16); if (w < 340) { w = Math.min(340, vw * 0.96); h = Math.round(w * 16 / 9); } }
    else { w = Math.min(vw * 0.94, 1000, (vh * 0.8) * 16 / 9); h = Math.round(w * 9 / 16); }
    box.style.width = Math.round(w) + "px"; box.style.height = Math.round(h) + "px";
  };
  const load = (v, title, vert, autoplay) => {
    const d = ensure(), box = d.querySelector(".player__box");
    size(box, vert);
    box.innerHTML = "";
    const f = document.createElement("iframe");
    f.src = v.yt ? `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=${autoplay ? 1 : 0}&rel=0&playsinline=1&modestbranding=1`
                 : `https://drive.google.com/file/d/${v.id}/preview`;
    f.title = title; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    box.append(f);
    return f;
  };
  return {
    prefetch(v, title, vert) { if (v.yt || ready === v.id) return; load(v, title, vert, false); ready = v.id; },
    open(v, title, vert) {
      const d = ensure();
      d.querySelector(".player__x").setAttribute("aria-label", UI.inq_close);
      if (!(ready === v.id && !v.yt)) load(v, title, vert, true);
      d.showModal();
    },
  };
})();

/* ---------- 작업물 갤러리: 장르 탭 + 구글 드라이브 영상 (works.js) ---------- */
{
  const rail = $("#rail-long"), tabs = $("#genres");
  const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  const items = (g) => (LANG === "ja" && g.itemsJa) || g.items;   // 일본어판 전용 목록이 있으면 그것을
  const show = (g) => {
    const vert = g.ratio === "v";
    rail.innerHTML = "";
    rail.className = `rail ${vert ? "rail--short" : "rail--long"}`;
    rail.scrollLeft = 0;
    items(g).forEach((v) => {
      const title = v.t[LANG] || v.t.ko;
      const fig = el("figure", "vid");
      const media = el("button", "vid__media");
      media.type = "button"; media.dataset.cursor = "";
      media.setAttribute("aria-label", UI.play(title));
      media.innerHTML = `<img alt="" loading="lazy" decoding="async" width="${vert ? 360 : 640}" height="${vert ? 640 : 360}" src="${v.id ? thumb(v.id, vert ? 720 : 1280) : `https://i.ytimg.com/vi/${v.yt}/${vert ? "hq720" : "maxresdefault"}.jpg`}"><span class="vid__play">${ICON.play}</span>`;
      if (!v.id) { // 드라이브 파일 없이 유튜브만 있는 영상: 썸네일이 없거나 작으면(120×90) 다음 크기로
        const img = media.querySelector("img"), tries = ["hqdefault"];
        const next = () => { if (tries.length) img.src = `https://i.ytimg.com/vi/${v.yt}/${tries.shift()}.jpg`; };
        img.addEventListener("load", () => { if (img.naturalWidth <= 120) next(); });
        img.addEventListener("error", next);
      }
      let hov = null;
      media.addEventListener("pointerenter", () => { hov = setTimeout(() => player.prefetch(v, title, vert), 180); });
      media.addEventListener("pointerleave", () => clearTimeout(hov));
      media.addEventListener("touchstart", () => player.prefetch(v, title, vert), { passive: true });
      media.addEventListener("click", () => player.open(v, title, vert));
      fig.append(media);
      fig.append(el("figcaption", null, esc(title)));
      rail.append(fig);
    });
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.g === g.id)));
    rail.dispatchEvent(new Event("scroll"));
  };
  WORKS.genres.forEach((g) => {
    const b = el("button", null, `${esc(g.name[LANG] || g.name.ko)}<span>${items(g).length}</span>`);
    b.type = "button"; b.dataset.g = g.id; b.dataset.cursor = "";
    b.addEventListener("click", () => show(g));
    tabs.append(b);
  });
  $("#folderAll").href = WORKS.folders.ai;
  show(WORKS.genres[0]);
}
{ // 작업물 좌우 이동 화살표 (장르를 바꾸거나 창 크기가 바뀌어도 상태를 다시 계산한다)
  const rail = $("#rail-long"), prev = $(".rail-btn--prev"), next = $(".rail-btn--next");
  const update = () => {
    const max = rail.scrollWidth - rail.clientWidth, can = max > 4;
    rail.parentElement.classList.toggle("no-scroll", !can);
    prev.disabled = !can || rail.scrollLeft < 4;
    next.disabled = !can || rail.scrollLeft > max - 4;
  };
  [prev, next].forEach((b) => b.addEventListener("click", () => rail.scrollBy({ left: Number(b.dataset.dir) * Math.max(rail.clientWidth * 0.8, 240), behavior: reduceMotion ? "auto" : "smooth" })));
  rail.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  if ("ResizeObserver" in window) new ResizeObserver(update).observe(rail);
  update();
}

const FLAG_KR = `<img class="crow__ico flag" src="assets/flag-kr.svg" alt="" width="45" height="30">`;   // 태극기

/* ---------- Contact ---------- */
{
  const fb = $("#formBtn");
  if (CONTENT.form) { fb.href = CONTENT.form; fb.insertAdjacentHTML("beforeend", ` ${ICON.out}`); } else fb.remove();
}
const toast = (msg, ms = 1800) => { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), ms); };
{
  const rows = $("#contactRows");
  const row = (k, html) => rows.append(el("div", "crow", `<span class="crow__k">${k}</span>${html}`));
  if (CONTENT.kakao) row(UI.k_kakao, `<a class="crow__v" href="${esc(CONTENT.kakao)}" target="_blank" rel="noopener"><img class="crow__ico" src="assets/katalk-sm.webp" alt="" width="30" height="30">${esc(CONTENT.kakaoDisplay || "KakaoTalk")}</a>`);
  if (CONTENT.telegram) row(UI.k_telegram, `<a class="crow__v" href="${esc(CONTENT.telegram)}" target="_blank" rel="noopener"><svg class="crow__ico" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="8" fill="#2aabee"/><path d="M6.5 14.6l15.6-6.1c.7-.3 1.4.2 1.2 1.3l-2.6 12.4c-.2.9-.7 1.1-1.5.7l-4-2.9-1.9 1.9c-.2.2-.4.4-.8.4l.3-4.1 7.4-6.7c.3-.3-.1-.5-.5-.2l-9.2 5.8-4-1.2c-.9-.3-.9-.9.2-1.3z" fill="#fff"/></svg>${esc(CONTENT.telegramDisplay || "Telegram")}</a>`);
  if (CONTENT.phone) row(UI.k_phone, `<a class="crow__v" href="tel:${esc(CONTENT.phone)}">${FLAG_KR}${esc(CONTENT.phoneDisplay || CONTENT.phone)}</a>`);
  if (CONTENT.email) {
    row(UI.k_email, `<a class="crow__v" href="mailto:${esc(CONTENT.email)}">${esc(CONTENT.email)}</a><button class="copy" type="button" data-cursor>${ICON.copy}${esc(UI.copy)}</button>`);
    rows.lastChild.querySelector(".copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(CONTENT.email); toast(UI.copied); } catch { toast(CONTENT.email); }
    });
  }
}


/* ---------- 문의 창: 이름 · 연락처 · 내용 · 첨부 → 구글 드라이브(앱스스크립트) ---------- */
{
  const dlg = $("#inqDialog"), form = $("#inqForm"), btn = $("#formBtn");
  if (CONTENT.inquiryUrl && dlg && dlg.showModal) {
    const MAX_FILES = 5, MAX_EACH = 10 * 1024 * 1024, MAX_TOTAL = 15 * 1024 * 1024;
    const OK_EXT = ["pdf", "doc", "docx", "hwp", "hwpx", "xls", "xlsx", "ppt", "pptx", "txt", "png", "jpg", "jpeg", "zip"];
    const fileInput = $("#inqFiles"), list = $("#inqList"), err = $("#inqErr"), submit = $("#inqSubmit"), done = $("#inqDone");
    let files = [];
    form.elements.phone.addEventListener("input", (e) => { const v = e.target.value.replace(/[^0-9+\-\s]/g, ""); if (v !== e.target.value) e.target.value = v; });
    const say = (m) => { err.textContent = m; err.hidden = !m; };
    const ext = (n) => (n.split(".").pop() || "").toLowerCase();
    const mb = (n) => (n / 1048576).toFixed(1) + "MB";
    const renderList = () => {
      list.innerHTML = "";
      files.forEach((f, i) => {
        const li = el("li", null, `<span>${esc(f.name)} <small>${mb(f.size)}</small></span>`);
        const x = el("button", null, esc(UI.inq_remove)); x.type = "button";
        x.addEventListener("click", () => { files.splice(i, 1); renderList(); });
        li.append(x); list.append(li);
      });
    };
    fileInput.addEventListener("change", () => {
      say("");
      for (const f of fileInput.files) {
        if (!OK_EXT.includes(ext(f.name))) { say(UI.inq_file_type + f.name); continue; }
        if (f.size > MAX_EACH) { say(UI.inq_file_big + f.name); continue; }
        if (files.length >= MAX_FILES) { say(UI.inq_file_many); break; }
        if (files.reduce((a, b) => a + b.size, 0) + f.size > MAX_TOTAL) { say(UI.inq_file_big + f.name); continue; }
        files.push(f);
      }
      fileInput.value = ""; renderList();
    });
    const toB64 = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = no; r.readAsDataURL(f); });
    const reset = () => { form.reset(); files = []; renderList(); say(""); form.hidden = false; done.hidden = true; };
    const openDlg = (e) => { e.preventDefault(); reset(); dlg.showModal(); form.elements.name.focus(); };
    btn.removeAttribute("target"); btn.href = "#inquiry"; btn.addEventListener("click", openDlg);
    $("#inqClose").addEventListener("click", () => dlg.close());
    $("#inqDoneClose").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    $("#inqKakao").href = CONTENT.kakao || "#";
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); say("");
      const name = form.elements.name.value.trim(), phone = form.elements.phone.value.trim(), message = form.elements.message.value.trim();
      if (!name || !phone || !message) return say(UI.inq_need);
      if (phone.replace(/\D/g, "").length < 8) return say(UI.inq_phone_bad);
      const email = form.elements.email.value.trim();
      let emailOut = email, msgOut = message;
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msgOut = message + "\n\n[이메일 입력값 · 형식 확인 필요] " + email; emailOut = ""; }
      if (!form.elements.consent.checked) return say(UI.inq_consent_need);
      const label = submit.firstElementChild; const keep = label.textContent;
      submit.disabled = true; label.textContent = UI.inq_sending;
      try {
        const payload = { name, phone, email: emailOut, message: msgOut, lang: LANG, page: location.href.split("?")[0], hp: form.elements.website.value,
          files: await Promise.all(files.map(async (f) => ({ name: f.name, type: f.type, data: await toB64(f) }))) };
        const res = await fetch(CONTENT.inquiryUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        const out = await res.json();
        if (!out.ok) throw new Error(out.error || "fail");
        dlg.close(); toast(UI.inq_ok_title, 4200);
      } catch (_) { say(UI.inq_err_send); }
      finally { submit.disabled = false; label.textContent = keep; }
    });
  }
}

/* ---------- Loader + nav + progress ---------- */
let afterLoad = [];
{
  const loader = $("#loader"), tc = $("#loaderTc"), start = performance.now(), DUR = reduceMotion || (() => { try { const f = sessionStorage.getItem("langSwitch"); sessionStorage.removeItem("langSwitch"); return f; } catch { return null; } })() ? 0 : 1100;
  const pad = (n) => String(n).padStart(2, "0");
  const tick = (now) => {
    const t = Math.min(1, (now - start) / Math.max(1, DUR)), frames = Math.floor(t * 96);
    tc.textContent = `00:00:${pad(Math.floor(frames / 24))}:${pad(frames % 24)}`;
    $("#loaderBar").style.transform = `scaleX(${t})`;
    if (t < 1) requestAnimationFrame(tick);
    else { loader.classList.add("done"); afterLoad.forEach((f) => f()); afterLoad = null; }
  };
  requestAnimationFrame(tick);
}
const onLoaded = (f) => (afterLoad ? afterLoad.push(f) : f());
{
  const nav = $("#nav"), bar = $("#progress");
  let lastY = scrollY, queued = false;
  const update = () => {
    queued = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("hide", y > lastY && y > 160);
    lastY = y;
    processUpdate();
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  nav.addEventListener("focusin", () => nav.classList.remove("hide"));
}

/* ---------- Process timeline: tilts flat and steps light up on scroll ---------- */
const tlEl = $("#timeline"), stepEls = [...document.querySelectorAll("#steps li")];
function processUpdate() {
  const r = tlEl.getBoundingClientRect(), vh = innerHeight;
  if (r.bottom < -200 || r.top > vh + 200) return;
  const p = clamp((vh - r.top) / (vh * 0.9), 0, 1);       // 0 when it enters, 1 near the middle
  if (!reduceMotion) { tlEl.style.setProperty("--tilt", `${(1 - p) * 38}deg`); tlEl.style.setProperty("--tscale", (0.92 + p * 0.08).toFixed(3)); }
  const ph = clamp((vh * 0.75 - r.top) / (vh * 0.9), 0, 1); // playhead runs across as you scroll
  tlEl.style.setProperty("--ph", ph.toFixed(3));
  stepEls.forEach((s, i) => s.classList.toggle("on", ph >= i / stepEls.length + 0.02 || (reduceMotion && p > 0)));
}
processUpdate();

/* ---------- Hero 3D background: ring of film frames from your videos + moving floor + mouse parallax ---------- */
{
  const ring = $("#ring3d"), cam = $("#sceneCam"), scene = $("#scene");
  const ids = CONTENT.longForm.map((v) => ytId(v.url)).filter(Boolean);
  const N = 10;
  for (let i = 0; i < N; i++) {
    const f = el("div", "frame3d");
    f.style.setProperty("--a", `${(360 / N) * i}deg`);
    if (ids.length) f.style.backgroundImage = `url(https://i.ytimg.com/vi/${ids[i % ids.length]}/mqdefault.jpg)`;
    ring.append(f);
  }
  // pause all scene animation when the hero is off screen
  new IntersectionObserver(([e]) => scene.classList.toggle("paused", !e.isIntersecting)).observe(scene);
  if (finePointer && !reduceMotion) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = null;
    const tick = () => {
      x = lerp(x, tx, 0.06); y = lerp(y, ty, 0.06);
      cam.style.setProperty("--ry", `${x.toFixed(3)}deg`); cam.style.setProperty("--rx", `${y.toFixed(3)}deg`);
      raf = Math.abs(x - tx) + Math.abs(y - ty) > 0.01 ? requestAnimationFrame(tick) : null;
    };
    addEventListener("pointermove", (e) => {
      if (scene.classList.contains("paused")) return;
      tx = (e.clientX / innerWidth - 0.5) * 10; ty = -(e.clientY / innerHeight - 0.5) * 6;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  }
}

/* ---------- EFFECT 1: Hanging, stretchy ID card (Verlet rope) ---------- */
{
  $("#cardName").textContent = CONTENT.name;
  $("#cardRole").textContent = CONTENT.cardRole;
  $("#cardCode").textContent = CONTENT.cardCode;
  $("#cardPhoto").src = CONTENT.photos.card; $("#cardPhoto").alt = CONTENT.name;
  $("#strapText").textContent = CONTENT.strapText.repeat(8);

  const SEGMENTS = 12, GRAVITY = 0.55, DAMPING = 0.982, MAX_SPEED = 16, CLIP_GAP = 16;
  const stage = $("#stage"), card = $("#card"), inner = $(".card__inner"), holo = $(".card__holo"), strap = $("#strapPath"), hint = $("#hint");
  let W, H, DW, DH, anchor, segLen, pts = [], cons = [], drag = null, hasDragged = false, settled = 0, running = false, visible = true, still = 0;

  const phone = () => innerWidth <= 700;
  const anchorX = () => (phone() ? 0.5 : 0.5);
  function build() {
    // the card is drawn at 250×360 and scaled to fit the screen height (the physics works in scaled size)
    DW = card.offsetWidth; DH = card.offsetHeight;
    const sh = stage.clientHeight;
    const s = phone() ? clamp((sh - 40) / DH, 0.42, 0.78) : clamp((sh - 210) / DH, 0.62, 1);
    W = DW * s; H = DH * s;
    const restTop = phone() ? Math.max(36, sh - H - 12) : Math.max(100, (sh - H) / 2 - 10);
    const ropeLen = Math.max(50, restTop - CLIP_GAP + 20);
    anchor = { x: stage.clientWidth * anchorX(), y: -20 };
    segLen = ropeLen / SEGMENTS; pts = []; cons = [];
    const lift = reduceMotion ? 0 : ropeLen + H + 60, sway = reduceMotion ? 0 : 90;
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
      pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : 1 });
    }
    const clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (reduceMotion ? 0 : 30);
    [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]].forEach(([x, y]) => pts.push({ x, y, px: x, py: y, w: 0.35 }));
    const [TL, TR, BR, BL] = [SEGMENTS + 1, SEGMENTS + 2, SEGMENTS + 3, SEGMENTS + 4];
    for (let i = 0; i < SEGMENTS; i++) cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true });
    const d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
    cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d },
      { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H }, { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H },
      { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
    if (reduceMotion) for (let i = 0; i < 400; i++) step(); // settle: show it hanging still
    card.classList.add("ready");
  }
  const corners = () => pts.slice(SEGMENTS + 1, SEGMENTS + 5);
  function solve() {
    for (const c of cons) {
      const A = pts[c.a], B = pts[c.b], dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
      if (c.stretchOnly && dist <= c.len) continue;
      const diff = (dist - c.len) / dist, wsum = A.w + B.w;
      if (!wsum) continue;
      A.x += dx * diff * (A.w / wsum); A.y += dy * diff * (A.w / wsum);
      B.x -= dx * diff * (B.w / wsum); B.y -= dy * diff * (B.w / wsum);
    }
  }
  function bilinear(u, v) {
    const [a, b, c, d] = corners();
    return { x: (1-u)*(1-v)*a.x + u*(1-v)*b.x + u*v*c.x + (1-u)*v*d.x, y: (1-u)*(1-v)*a.y + u*(1-v)*b.y + u*v*c.y + (1-u)*v*d.y, w: [(1-u)*(1-v), u*(1-v), u*v, (1-u)*v] };
  }
  function step() {
    for (const p of pts) {
      if (!p.w) continue;
      const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED), vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + GRAVITY;
    }
    if (drag) {
      const g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
      corners().forEach((p, i) => { const k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
    }
    for (let i = 0; i < 14; i++) solve();
  }
  function render() {
    const [TL, TR, , BL] = corners();
    const ax = (TR.x - TL.x) / DW, ay = (TR.y - TL.y) / DW, bx = (BL.x - TL.x) / DH, by = (BL.y - TL.y) / DH;
    card.style.transform = `matrix(${ax},${ay},${bx},${by},${TL.x},${TL.y})`;
    const cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
    const ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
    inner.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
    holo.style.setProperty("--gx", `${50 + ry * 1.5 + Math.atan2(ay, ax) * 60}%`);
    holo.style.setProperty("--gy", `${50 + rx * 1.5}%`);
    let d = `M ${pts[0].x} ${pts[0].y - 40} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < SEGMENTS; i++) d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
    d += ` L ${pts[SEGMENTS].x} ${pts[SEGMENTS].y + 6}`;
    strap.setAttribute("d", d);
    const motion = Math.abs(cxv) + Math.abs(cyv);
    if (!hasDragged) {
      const [, , BR, BL2] = corners();
      hint.style.left = `${(BR.x + BL2.x) / 2}px`; hint.style.top = `${Math.max(BR.y, BL2.y) + 22}px`;
      settled = motion < 0.6 ? settled + 1 : 0;
      hint.classList.toggle("show", settled > 30);
    }
    still = !drag && motion < 0.02 ? still + 1 : 0;
  }
  // run the loop only while something moves and the card is on screen
  const loop = () => {
    if (!visible && !drag) { running = false; return; }
    step(); render();
    if (still > 90) { running = false; return; }
    requestAnimationFrame(loop);
  };
  const wake = () => { still = 0; if (!running) { running = true; requestAnimationFrame(loop); } };

  const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  card.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const p = local(e), [TL, TR, , BL] = corners();
    const ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
    drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), ...p };
    card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
    if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); }
    wake();
  });
  card.addEventListener("pointermove", (e) => { if (drag) Object.assign(drag, local(e)); });
  // on release, scale the throw speed down so it can't leave the screen
  const release = () => { drag = null; card.classList.remove("dragging"); pts.forEach((p) => { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); }); wake(); };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  let lastW = innerWidth, lastH = stage.clientHeight;
  addEventListener("resize", () => {
    if (!anchor) return;
    const h = stage.clientHeight;
    // rebuild when switching phone/desktop or when the height changes a lot (not for the phone URL bar)
    if ((innerWidth <= 700) !== (lastW <= 700) || Math.abs(h - lastH) > 120) { lastW = innerWidth; lastH = h; build(); render(); wake(); return; }
    lastW = innerWidth;
    const nx = stage.clientWidth * anchorX(), dx = nx - anchor.x;
    pts.forEach((p) => { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx;
    render(); wake();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(stage);

  build(); render();
  onLoaded(() => wake()); // drop after the loader
}

/* ---------- EFFECT 2: Venom mask reveal (소개 사진 자리가 릴로 바뀌어 요소가 없으면 건너뜀) ---------- */
if ($("#frame")) {
  const CFG = { size: 0.2, pressSize: 0.32, smooth: 0.18 };
  const normal = $("#normal"), hero = $("#hero");
  normal.src = CONTENT.photos.normal; normal.alt = `Portrait of ${CONTENT.name}`;
  hero.src = CONTENT.photos.hero;
  normal.loading = hero.loading = "lazy";
  const wrap = $("#reveal"), frame = $("#frame"), layer = $("#heroLayer"), ring = $("#ring");
  let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, r = 0, tr = 0, raf = null;
  const tick = () => {
    const k = reduceMotion ? 1 : CFG.smooth;
    x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduceMotion ? 1 : 0.12);
    const w = frame.clientWidth, h = frame.clientHeight;
    layer.style.setProperty("--mx", `${x * w}px`); layer.style.setProperty("--my", `${y * h}px`); layer.style.setProperty("--r", `${r}px`);
    ring.style.left = `${x * w}px`; ring.style.top = `${y * h}px`; ring.style.width = ring.style.height = `${r * 2}px`;
    raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tick) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };
  frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CFG.size; wrap.classList.add("active"); kick(); });
  frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * CFG.size) tr = frame.clientWidth * CFG.size; kick(); });
  frame.addEventListener("pointerleave", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * CFG.pressSize; wrap.classList.add("active"); frame.setPointerCapture(e.pointerId); kick(); });
  frame.addEventListener("pointerup", (e) => { tr = e.pointerType === "mouse" ? frame.clientWidth * CFG.size : 0; if (tr === 0) wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointercancel", () => { tr = 0; wrap.classList.remove("active"); kick(); });
}


/* ---------- 소개 옆 AI 영상 릴: 드라이브 썸네일이 천천히 확대되며 이어진다 · 누르면 그 영상 재생 ---------- */
{
  const box = $("#showSlides"), dots = $("#showDots"), root = $("#showcase");
  const byId = {};
  WORKS.genres.forEach((g) => g.items.forEach((v) => { byId[v.id] = v; }));
  const list = (WORKS.showcase || []).map((id) => byId[id]).filter(Boolean);
  if (box && list.length) {
    let cur = 0, timer = null;
    const slides = list.map((v, i) => {
      const d = el("button", "showcase__slide" + (i ? "" : " on"));
      d.type = "button"; d.dataset.cursor = "";
      d.setAttribute("aria-label", UI.play(v.t[LANG] || v.t.ko));
      d.style.backgroundImage = `url(https://drive.google.com/thumbnail?id=${v.id}&sz=w720)`;
      d.addEventListener("click", () => player.open(v, v.t[LANG] || v.t.ko, false));
      box.append(d);
      dots.append(el("i", i ? "" : "on"));
      return d;
    });
    const go = (n) => {
      slides[cur].classList.remove("on"); dots.children[cur].classList.remove("on");
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add("on"); dots.children[cur].classList.add("on");
    };
    const play = () => { if (!reduceMotion && !timer) timer = setInterval(() => go(cur + 1), WORKS.showcaseMs || 2400); };
    const stop = () => { clearInterval(timer); timer = null; };
    root.addEventListener("pointerenter", stop); root.addEventListener("pointerleave", play);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
    play();
    // 넘어가기 전에 모든 썸네일을 미리 받아 둔다(처음 한 번만 조금 걸림)
    list.forEach((v) => { const im = new Image(); im.src = `https://drive.google.com/thumbnail?id=${v.id}&sz=w720`; });
  }
}

/* ---------- EFFECT 3: 3D "let's collab" goo button (Venom Button by exteestudio, MIT) ---------- */
{
  const frame = $("#venomFrame"), hit = $("#venomHit");
  hit.textContent = CONTENT.collabLabel; hit.href = CONTENT.collabLink;
  if (/^https?:/.test(CONTENT.collabLink)) { hit.target = "_blank"; hit.rel = "noopener"; }
  // 문의 섹션이 화면에 보이면 버튼을 숨긴다 (내용을 가리지 않게)
  if ("IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => hit.classList.toggle("hide", e.isIntersecting)), { threshold: 0.12 }).observe($("#contact"));
  // click: go to contact; if you're already there, open the Kakao chat
  hit.addEventListener("click", (e) => {
    const c = $("#contact").getBoundingClientRect();
    if (CONTENT.kakao && c.top < innerHeight * 0.5 && c.bottom > 0) { e.preventDefault(); open(CONTENT.kakao, "_blank", "noopener"); }
  });
  let geo = null, ready = false, rect = null;
  const SLOW_KEY = "goo-slow";
  // a "too slow" result is remembered for 7 days, then the test runs again
  // FORCE_GOO = true always shows the 3D goo on computers (like the reference site), skipping the speed test.
  // Set it to false to bring back the speed test and the light pill fallback on slow graphics chips.
  const FORCE_GOO = true;
  let slow = false; try { slow = !FORCE_GOO && Date.now() - Number(localStorage.getItem(SLOW_KEY) || 0) < 7 * 864e5; } catch {}

  // time 5 real goo frames; if the median is over 10 ms, use the light CSS pill instead
  function gpuFastEnough() {
    try {
      const w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); };
      v._debug.paused = true; sync();
      const t = [];
      for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
      v._debug.paused = false;
      t.sort((a, b) => a - b);
      return t[2] < 10;
    } catch { return false; }
  }
  const measure = () => { rect = frame.getBoundingClientRect(); };
  const place = () => {
    if (!geo || !ready) return;
    measure();
    Object.assign(hit.style, { left: `${rect.left + geo.cx - geo.hw}px`, top: `${rect.top + geo.cy - geo.hh}px`, width: `${geo.hw * 2}px`, height: `${geo.hh * 2}px` });
  };
  const send = (t, e) => {
    if (!ready || !rect || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ venom: "ptr", t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
  };
  addEventListener("pointermove", (e) => send("move", e), { passive: true });
  addEventListener("pointerdown", (e) => send("down", e), { passive: true });
  addEventListener("pointerup", (e) => send("up", e), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => send("leave"));
  addEventListener("blur", () => send("leave"));
  addEventListener("resize", () => { measure(); send("layout"); place(); });
  addEventListener("message", (m) => {
    if (m.source !== frame.contentWindow || !m.data) return;
    const d = m.data;
    if (d.venom === "layout") { geo = d; place(); }
    if (d.venom === "ready") {
      const test = () => setTimeout(() => {
        if (!FORCE_GOO && !gpuFastEnough()) { try { localStorage.setItem(SLOW_KEY, String(Date.now())); } catch {} frame.remove(); return; }
        ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
      }, 400);
      // only time it while the tab is on screen, or a background tab would always look slow
      if (document.hidden) document.addEventListener("visibilitychange", function once() { if (!document.hidden) { document.removeEventListener("visibilitychange", once); test(); } });
      else test();
    }
    if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
  });
  // pause the goo when the tab is hidden (unload it), bring it back when visible
  if (CONTENT.gooButton && finePointer && !reduceMotion && !slow) {
    const go = () => { if (frame.isConnected && !frame.src) frame.src = `collab/venom.html?label=${encodeURIComponent(CONTENT.collabLabel)}`; };
    if (FORCE_GOO) onLoaded(() => setTimeout(go, 600));
    else setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : go()), 3500);
  } else {
    frame.remove();
  }
}

/* ---------- EFFECT 4: Cursor follower ring ---------- */
if (finePointer && !reduceMotion) {
  document.documentElement.classList.add("has-cursor");
  const root = $("#cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), halo = $(".cursor__halo");
  let mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my, raf = null;
  const HOT = "a, button, iframe, [data-cursor], .vid__media";
  const loop = () => {
    rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2); hx = lerp(hx, mx, 0.12); hy = lerp(hy, my, 0.12);
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    halo.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
    raf = Math.abs(hx - mx) + Math.abs(hy - my) > 0.1 ? requestAnimationFrame(loop) : null;
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    const t = e.target;
    root.classList.toggle("hot", !!(t.closest && t.closest(HOT)));
    root.classList.toggle("off", !!(t.closest && t.closest("#frame")));
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => root.classList.add("off"));
  document.documentElement.addEventListener("pointerenter", () => root.classList.remove("off"));
}
