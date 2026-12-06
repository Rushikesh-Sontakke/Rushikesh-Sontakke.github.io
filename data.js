/*
 * All of the website's content lives here. Edit this file to change any text;
 * index.html, styles.css and app.js do not need to change.
 * Every visible string has a Traditional Chinese (zh) and an English (en) version.
 */
window.CARD = {
  person: {
    name: "Rushikesh Sontakke",
    email: "sontakkerushikesh547@gmail.com",
    github: "https://github.com/Rushikesh-Sontakke",
    githubHandle: "Rushikesh-Sontakke",
    linkedin: "https://www.linkedin.com/in/rushikesh-sontakke1008/",
    role: { zh: "AI 系統串接工程師", en: "AI systems integration engineer" },
    school: { zh: "國立清華大學 電機資訊學士", en: "B.S. EECS, National Tsing Hua University" },
    org: "National Tsing Hua University",
    city: "Hsinchu",
    country: "Taiwan",
    location: { zh: "台灣新竹", en: "Hsinchu, Taiwan" },
  },

  hero: {
    // In Chinese the headline only wraps at spaces, so the space below sets the line break.
    headline: { zh: "把 AI 模型 接上真實世界的系統", en: "I connect AI models to the systems people use" },
    intro: {
      zh: "我是 Rushikesh Sontakke，AI 系統串接工程師。從資料管線、模型到上線服務，我負責把整條路接起來，一路做到真的能用。",
      en: "I'm Rushikesh Sontakke, an AI systems integration engineer. I build the whole path from data pipeline to model to shipped service, and keep going until it actually works.",
    },
    facts: [
      { k: { zh: "學歷", en: "Education" }, v: { zh: "清華電資學士，2027 年 1 月畢業", en: "NTHU EECS, graduating Jan 2027" } },
      { k: { zh: "所在地", en: "Based in" }, v: { zh: "台灣新竹", en: "Hsinchu, Taiwan" } },
      { k: { zh: "可到職", en: "Available" }, v: { zh: "2027 年 2 月起，全職", en: "Full-time from Feb 2027" } },
    ],
  },

  // From the Innora AI 命盤 result card (assets/innora-card.png).
  chart: {
    source: { zh: "Innora AI 命盤", en: "Innora AI destiny chart" },
    archetype: { zh: "玄鐵機匠", en: "Dark-Iron Artificer" },
    sealTitle: { zh: "Innora AI 命盤：玄鐵機匠", en: "Innora AI destiny chart: Dark-Iron Artificer" },
    fit: {
      zh: "建議方向是 AI 系統串接工程師：技術底子與嚴謹的測試習慣是強項，適合擔任把底層模型與實際業務穩定對接的技術主力。這正是我一直在做的事，例如把藥丸辨識模型包成 Docker 化的 Flask API，讓手機 App 直接呼叫。",
      en: "The suggested path is AI systems integration: strong technical foundations and careful testing habits, suited to being the engineer who reliably connects underlying models to the business. That is what I already do, for example packaging a pill-recognition model as a Dockerised Flask API that a mobile app calls directly.",
    },
    weak: {
      zh: "命盤也指出，行動執行（55 分）是我最弱的一項。所以這個網站先做出來、先分享出去，之後再持續修。",
      en: "The chart also flagged execution (55) as my weakest score. So this site shipped first, imperfections and all, and will keep improving.",
    },
    fortune: {
      zh: "星象顯示處女座般的嚴謹正在封印你的潛能，偶爾帶著破綻先發制人，命運自會替你除錯。",
      en: "The stars say a Virgo-like rigour is keeping your potential sealed. Now and then, move first with a flaw still showing; fate will debug the rest.",
    },
    quizUrl: "https://sifang.404table.com/quiz",
    // Clockwise from the top, as on the original card.
    radar: [
      { zh: "探索動機", en: "Curiosity", v: 60 },
      { zh: "技術底子", en: "Tech depth", v: 78 },
      { zh: "學習敏捷", en: "Learning", v: 72 },
      { zh: "協作溝通", en: "Teamwork", v: 75 },
      { zh: "商業嗅覺", en: "Business", v: 62 },
      { zh: "行動執行", en: "Execution", v: 55 },
    ],
  },

  // Featured projects, each drawn with its system pipeline.
  featured: [
    {
      title: { zh: "藥丸辨識系統", en: "Pill identification system" },
      kind: { zh: "研究專案，全端：模型、API 與手機 App", en: "Research project, full stack: model, API and mobile app" },
      desc: {
        zh: "從一張照片辨識藥丸，並回傳最可能的藥物、適應症與副作用。後端以 Flask 包成服務、用 Docker 部署在 Hugging Face Spaces；React Native 手機 App 讓使用者拍照、修正辨識結果，再比對藥品資料庫。",
        en: "Identifies a pill from one photo and returns the most likely medications with indications and side effects. The Flask backend runs in Docker on Hugging Face Spaces; a React Native app lets people take the photo, correct what was detected, and match it against a drug database.",
      },
      result: { zh: "403 類藥品；刻字辨識準確率從 63% 提升到 79.6%", en: "403 drug classes; imprint accuracy raised from 63% to 79.6%" },
      stack: ["Python", "PyTorch", "YOLOv8", "OpenCV", "OpenOCR", "Flask", "Docker", "React Native", "Expo"],
      links: [
        { repo: "Pill_Identification_Deep_Learning", label: { zh: "後端原始碼", en: "Backend code" } },
        { repo: "MedicalDetectionApp", label: { zh: "App 原始碼", en: "App code" } },
        { url: "https://rushijain-pill-identification.hf.space", label: { zh: "開啟線上版", en: "Open live demo" } },
      ],
      pipeline: [
        { zh: "手機 App 拍照或上傳", en: "Photo from the mobile app" },
        { zh: "YOLOv8 找出藥丸", en: "YOLOv8 finds the pill" },
        { zh: "8 個角度 OCR 讀刻字", en: "OCR reads the imprint at 8 angles" },
        { zh: "HSV 顏色與形狀分析", en: "HSV colour and shape analysis" },
        { zh: "比對藥品資料庫", en: "Match against the drug database" },
        { zh: "Flask API 回傳藥物資訊", en: "Flask API returns the drug details" },
      ],
    },
    {
      title: { zh: "Threads 貼文分析工具", en: "Threads post analyzer" },
      kind: { zh: "全端資料應用", en: "Full-stack data app" },
      desc: {
        zh: "輸入 Threads 帳號，自動抓取 30 篇以上近期貼文，清理資料、計算互動指標、畫出 6 張圖表，並用 Claude 產生內容策略建議。網站以 Next.js 搭配 Supabase（登入、Postgres、RLS 權限），爬蟲在獨立的 Python worker 執行。",
        en: "Enter a Threads account and it collects 30+ recent posts, cleans them, computes engagement metrics, draws 6 charts and uses Claude to suggest a content strategy. A Next.js site on Supabase (auth, Postgres, row-level security), with scraping in a separate Python worker.",
      },
      result: { zh: "可同時分析最多 5 個帳號並互相比較，報表可匯出 CSV／JSON", en: "Up to 5 accounts analysed and compared at once; reports export to CSV or JSON" },
      stack: ["Next.js", "TypeScript", "Supabase", "Python", "Playwright", "Claude API"],
      links: [
        { repo: "NLP_Data", label: { zh: "看原始碼", en: "View code" } },
        { url: "https://nlp-data-eight.vercel.app", label: { zh: "開啟線上版", en: "Open live demo" } },
      ],
      pipeline: [
        { zh: "在網站輸入帳號", en: "Account entered on the site" },
        { zh: "Supabase 任務佇列", en: "Job queued in Supabase" },
        { zh: "Python worker 用 Playwright 抓貼文", en: "Python worker scrapes with Playwright" },
        { zh: "清理資料、計算互動指標", en: "Clean data, compute engagement" },
        { zh: "Claude 產生內容策略建議", en: "Claude suggests a content strategy" },
        { zh: "報表、圖表與多帳號比較", en: "Report, charts and comparison" },
      ],
    },
    {
      title: { zh: "AI 實習職缺助理", en: "AI Internship Hunter" },
      kind: { zh: "在本機執行的 AI 工具", en: "Local-first AI tool" },
      desc: {
        zh: "從公開的 ATS 職缺 API 匯入資料、以 SQLite 去重，用關鍵字加語意向量的混合比對排序職缺，並只根據真實經歷產生客製履歷與求職信。流程一定停在送出前，由人審核。",
        en: "Imports postings from public ATS APIs, deduplicates them in SQLite, ranks them by hybrid keyword and embedding similarity, and drafts tailored resumes and cover letters from real evidence only. It always stops before submission for human review.",
      },
      result: { zh: "只用 Python 標準函式庫撰寫 CLI 與單元測試；不會捏造任何資歷", en: "CLI and unit tests use only the Python standard library; it never invents a qualification" },
      stack: ["Python", "SQLite", "Sentence Transformers", "Playwright"],
      links: [{ repo: "AI-Internship-Hunter", label: { zh: "看原始碼", en: "View code" } }],
      pipeline: [
        { zh: "公開 ATS 職缺 API", en: "Public ATS job APIs" },
        { zh: "SQLite 儲存並去重", en: "Stored and deduplicated in SQLite" },
        { zh: "關鍵字加語意向量混合排序", en: "Hybrid keyword and embedding ranking" },
        { zh: "依真實經歷客製履歷", en: "Resume tailored from real evidence" },
        { zh: "人工審核，不自動送出", en: "Human review; never auto-submits" },
      ],
    },
    {
      title: { zh: "SeER 歌曲推薦模型重現", en: "SeER song recommender, reproduced" },
      kind: { zh: "論文重現研究", en: "Paper reproduction" },
      desc: {
        zh: "以 PyTorch 依論文（arXiv:1907.01640）重新實作 SeER：結合協同過濾與 MIDI 序列模型的可解釋推薦系統，並以 Segment Forward Propagation 找出影響每次推薦的 10 秒片段。GRU 與 LSTM 的對照實驗在參數更少的情況下提升了 MAP@10。",
        en: "A PyTorch reimplementation of SeER (arXiv:1907.01640), an explainable recommender combining collaborative filtering with a sequence model over MIDI, using Segment Forward Propagation to find the 10-second segments behind each recommendation. A GRU vs. LSTM comparison improved MAP@10 with fewer parameters.",
      },
      result: { zh: "94.1 萬筆互動資料；MAP@10 0.463，超過論文基準", en: "941K interactions; MAP@10 0.463, above the published benchmark" },
      stack: ["Python", "PyTorch", "NumPy", "Pandas"],
      links: [{ repo: "MIR_seer_GRU", label: { zh: "看原始碼", en: "View code" } }],
      pipeline: [
        { zh: "Million Song 與 Lakh MIDI 資料集", en: "Million Song and Lakh MIDI datasets" },
        { zh: "32,180 位使用者 × 6,442 首歌", en: "32,180 users × 6,442 songs" },
        { zh: "使用者嵌入加 GRU 序列模型", en: "User embedding plus GRU sequence model" },
        { zh: "預測評分並排序推薦", en: "Predict ratings, rank songs" },
        { zh: "找出影響推薦的 10 秒片段", en: "Explain with the 10-second segments" },
      ],
    },
  ],

  // The rest of the public repositories that are not forks.
  others: [
    {
      repo: "MIR_seer",
      title: { zh: "SeER 重現（LSTM 版）", en: "SeER reproduction (LSTM)" },
      desc: { zh: "依論文原始架構實作的 LSTM 版本，作為 GRU 版的比較基準。RMSE 1.24、NDCG@10 0.993（論文為 0.987）。", en: "The LSTM version following the paper's original architecture, used as the GRU version's baseline. RMSE 1.24, NDCG@10 0.993 (paper: 0.987)." },
      stack: ["PyTorch", "NumPy"],
    },
    {
      repo: "student-performance-ml",
      title: { zh: "可解釋的學生成績預測", en: "Explainable student performance prediction" },
      desc: { zh: "SciPy 最佳化權重的四模型集成，加上 SHAP 解釋與 Streamlit 介面。6,607 筆資料，RMSE 1.80、R² 0.77。", en: "A four-model ensemble with SciPy-optimised weights, SHAP explanations and a Streamlit app. 6,607 records, RMSE 1.80, R² 0.77." },
      stack: ["scikit-learn", "XGBoost", "SHAP", "Streamlit"],
    },
    {
      repo: "ChatSphere--Real-time-Chatroom",
      title: { zh: "ChatSphere 即時聊天室", en: "ChatSphere real-time chat" },
      desc: { zh: "私訊與群組、傳圖片、回覆、表情回應、搜尋與通知，以 Firestore 安全規則控管權限。清華 Software Studio 課程專題。", en: "Private and group chats, images, replies, reactions, search and notifications, with Firestore security rules. Built for NTHU's Software Studio course." },
      stack: ["React", "Firebase"],
      live: "https://chatroom-169b3.web.app",
    },
    {
      repo: "Ludo_v2",
      title: { zh: "Battle Ludo 對戰飛行棋", en: "Battle Ludo" },
      desc: { zh: "物理骰子、吃子與護盾／雙倍移動／重擲技能，支援 2–4 人同機或 AI 對手，Firebase 帳號與雲端存檔。", en: "Physics dice, captures and abilities (shield, double move, re-roll), 2–4 player hot-seat or an AI opponent, and Firebase accounts with cloud saves." },
      stack: ["Cocos Creator", "TypeScript", "Firebase"],
    },
    {
      repo: "Mario_web",
      title: { zh: "橫向捲軸平台遊戲", en: "Side-scrolling platformer" },
      desc: { zh: "課程專題：Box2D 物理與重力、跟隨鏡頭、視差背景、關卡選擇、敵人與道具方塊，以及完整的遊戲流程。", en: "A course project: Box2D physics, a following camera, a parallax background, level select, enemies and item blocks, and a full game flow." },
      stack: ["Cocos Creator", "JavaScript", "Box2D"],
    },
  ],

  experience: [
    {
      when: { zh: "2026.09 – 現在", en: "Sep 2026 – now" },
      title: { zh: "大學部研究生，演算法實驗室（Prof. Wing-Kai Hon）", en: "Undergraduate researcher, Algorithms Lab (Prof. Wing-Kai Hon)" },
      org: { zh: "國立清華大學", en: "National Tsing Hua University" },
      text: {
        zh: "研究以機器學習偵測玻璃基板穿孔（TGV）的內部缺陷：從感測波形做訊號處理、建立 CNN 模型，並處理罕見事件的異常偵測。",
        en: "Machine learning for subsurface defects in glass substrates (through-glass vias) from sensor waveforms: signal processing, CNN models and anomaly detection for rare events.",
      },
    },
    {
      when: { zh: "2025.09 – 2026.01", en: "Sep 2025 – Jan 2026" },
      title: { zh: "助教，程式設計導論（Python）", en: "Teaching assistant, Introduction to Programming (Python)" },
      org: { zh: "國立清華大學 電機資訊學院", en: "NTHU, College of EECS" },
      text: {
        zh: "以英文帶 20 多位學生的每週實驗課與除錯時段，並籌辦課程黑客松。",
        en: "Ran weekly labs and debugging sessions in English for 20+ students, and organised a course hackathon.",
      },
    },
    {
      when: { zh: "2025.07 – 2025.08", en: "Jul – Aug 2025" },
      title: { zh: "技術評審，ITSA 黑客松", en: "Technical reviewer, ITSA Hackathon" },
      org: { zh: "遠端", en: "Remote" },
      text: {
        zh: "評審 AI 與全端參賽作品的正確性、程式品質與難度，撰寫評審報告，並實作參考解答來校準題目難度。",
        en: "Reviewed AI and full-stack submissions for correctness, code quality and difficulty, wrote evaluation reports, and built reference solutions to calibrate task difficulty.",
      },
    },
    {
      when: { zh: "2025.02 – 2026.01", en: "Feb 2025 – Jan 2026" },
      title: { zh: "大學部研究助理，深度學習藥丸辨識系統", en: "Undergraduate research assistant, deep-learning pill recognition" },
      org: { zh: "國立清華大學", en: "National Tsing Hua University" },
      text: {
        zh: "建立 403 類藥品的端到端辨識管線。以影像增強實驗與逐類錯誤分析，把刻字辨識準確率從 63% 提升到 79.6%，並以 Docker 化的 Flask API 上線，供行動 App 使用。",
        en: "Built an end-to-end recognition pipeline for 403 drug classes. Raised imprint accuracy from 63% to 79.6% through image-enhancement experiments and per-class error analysis, and shipped it as a Dockerised Flask API for a mobile app.",
      },
    },
    {
      when: { zh: "2022.09 – 2027.01", en: "Sep 2022 – Jan 2027" },
      title: { zh: "電機資訊學士", en: "B.S. in Electrical Engineering and Computer Science" },
      org: { zh: "國立清華大學", en: "National Tsing Hua University" },
      text: {
        zh: "教育部臺灣獎學金（全額）。修習機器學習、資料結構、作業系統、軟體工程與 R 統計分析。",
        en: "MOE Taiwan Scholarship (full funding). Coursework in machine learning, data structures, operating systems, software engineering and statistics in R.",
      },
    },
  ],

  skills: [
    { k: { zh: "程式語言", en: "Languages" }, v: "Python, SQL, TypeScript / JavaScript, C, C++, R" },
    { k: { zh: "機器學習", en: "Machine learning" }, v: "PyTorch, TensorFlow, scikit-learn, XGBoost, SHAP; CNN, GRU / LSTM, ensembles" },
    { k: { zh: "電腦視覺", en: "Computer vision" }, v: "YOLOv8, OpenCV, OCR (OpenOCR / SVTRv2), image enhancement, multimodal feature fusion" },
    { k: { zh: "生成式 AI", en: "Generative AI" }, v: "Sentence Transformers, semantic search and ranking, prompt engineering, Claude API, Claude Code" },
    { k: { zh: "資料", en: "Data" }, v: "Pandas, NumPy, PostgreSQL (Supabase), MySQL, SQLite, REST API ingestion" },
    { k: { zh: "網頁與 App", en: "Web and apps" }, v: "Flask, React, Next.js, React Native (Expo), Firebase, Streamlit" },
    { k: { zh: "工程工具", en: "Engineering" }, v: "Docker, Git / GitHub, Linux, Playwright, Hugging Face Spaces, Vercel" },
  ],

  ui: {
    skip: { zh: "跳到主要內容", en: "Skip to content" },
    langBtn: { zh: "EN", en: "中文" },
    langLabel: { zh: "Switch to English", en: "切換為中文" },
    title: { zh: "Rushikesh Sontakke｜AI 系統串接工程師", en: "Rushikesh Sontakke | AI systems integration engineer" },
    menu: { zh: "選單", en: "Menu" },
    nav: {
      projects: { zh: "作品", en: "Projects" },
      experience: { zh: "經歷", en: "Experience" },
      skills: { zh: "技能", en: "Skills" },
      chart: { zh: "AI 命盤", en: "AI chart" },
      contact: { zh: "聯絡", en: "Contact" },
    },
    ctaProjects: { zh: "看作品", en: "See my projects" },
    ctaContact: { zh: "聯絡我", en: "Get in touch" },
    cardHint: { zh: "點名片翻面", en: "Tap the card to flip it" },
    front: { zh: "名片正面", en: "Card front" },
    back: { zh: "名片背面", en: "Card back" },
    scanSite: { zh: "掃描開啟我的網站", en: "Scan to open my site" },
    share: { zh: "分享", en: "Share" },
    shareSite: { zh: "分享網站", en: "Share this site" },
    save: { zh: "存入通訊錄", en: "Save contact" },
    qr: { zh: "QR Code", en: "QR code" },
    qrTitle: { zh: "掃描開啟這個網站", en: "Scan to open this site" },
    qrMissing: { zh: "QR Code 載入失敗，請直接分享下方連結。", en: "The QR code could not load. Share the link below instead." },
    close: { zh: "關閉", en: "Close" },
    copied: { zh: "已複製網站連結", en: "Link copied" },
    copyFailed: { zh: "無法自動複製，請手動複製網址列的連結。", en: "Couldn't copy automatically. Copy the link from the address bar." },
    saved: { zh: "已下載聯絡人檔案", en: "Contact file downloaded" },
    shareText: { zh: "Rushikesh Sontakke 的個人網站", en: "Rushikesh Sontakke's personal site" },
    projects: { zh: "作品", en: "Projects" },
    projectsNote: { zh: "GitHub 上我自己的 10 個公開專案。先看四個重點專案和它們的系統架構，其他作品列在後面。", en: "All 10 of my own public repositories on GitHub. Four featured projects first, with how each system fits together, then the rest." },
    pipeline: { zh: "系統流程", en: "How it fits together" },
    others: { zh: "其他作品", en: "More projects" },
    allRepos: { zh: "在 GitHub 查看全部", en: "See everything on GitHub" },
    code: { zh: "看原始碼", en: "View code" },
    live: { zh: "開啟線上版", en: "Open live demo" },
    experience: { zh: "經歷與學歷", en: "Experience and education" },
    skills: { zh: "技能", en: "Skills" },
    chart: { zh: "AI 命盤", en: "AI destiny chart" },
    chartNote: { zh: "Innora AI 命盤測驗把我歸為", en: "The Innora AI destiny-chart quiz named me a" },
    chartCard: { zh: "查看原始命盤卡", en: "See the original card" },
    chartQuiz: { zh: "做這個測驗", en: "Take the quiz" },
    contact: { zh: "聯絡我", en: "Get in touch" },
    
    footer: { zh: "為 Innora AI 種子計畫製作。", en: "Made for the Innora AI seed project." },
  },
};
