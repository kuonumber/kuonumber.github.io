/**
 * Single source of truth for Hao-Chieh Kuo's Projects & Medium Articles.
 * Add new entries at the top of PROJECTS or ARTICLES and every page updates automatically.
 */

window.KUO_DATA = {
  profile: {
    name: "Hao-Chieh Kuo",
    handle: "kuonumber",
    role: "AI Agent R&D · ML Engineer",
    location: "台中, 台灣",
    email: "v7368858@gmail.com",
    github: "https://github.com/kuonumber",
    linkedin: "https://www.linkedin.com/in/kuohaochieh/",
    medium: "https://medium.com/@kuonumber"
  },

  projects: [
    {
      name: "cleanyourtv",
      title: "CleanYourTV 實作筆記",
      lang: "Shell / ADB",
      langColor: "#38bdf8",
      summary: "記錄如何使用開源工具 CleanYourTV，透過 Wi-Fi ADB 為舊款 Android TV 移除廣告並更換桌面。",
      tags: ["Android TV", "ADB", "Open Source"],
      repo: "https://github.com/kuonumber/cleanyourtv",
      article: "https://kuonumber.medium.com/%E8%AE%93-2016-%E5%B9%B4%E7%9A%84-sony-%E9%9B%BB%E8%A6%96%E9%87%8D%E7%8D%B2%E6%96%B0%E7%94%9F-%E7%94%A8-cleanyourtv-%E5%B9%AB-android-tv-7-0-%E5%8E%BB%E5%BB%A3%E5%91%8A-%E6%8F%9B%E6%A1%8C%E9%9D%A2-7c02fbd2bf56"
    },
    {
      name: "home-printer",
      title: "Home Printer（家用快印）",
      lang: "Swift / SwiftUI",
      langColor: "#fb923c",
      summary: "跨 Mac 與 iPhone 的輕量列印橋接工具，讓不支援 AirPrint 的傳統印表機也能直接從手機批次整理並送印 PDF 與圖片。",
      tags: ["SwiftUI", "iOS", "macOS"],
      repo: "https://github.com/kuonumber/home-printer",
      article: "https://kuonumber.medium.com/%E6%8A%8A%E8%88%8A%E5%8D%B0%E8%A1%A8%E6%A9%9F%E8%AE%8A%E6%88%90%E6%89%8B%E6%A9%9F%E5%88%97%E5%8D%B0%E7%AB%99-%E6%88%91%E5%81%9A%E4%BA%86%E4%B8%80%E5%80%8B-%E5%AE%B6%E7%94%A8%E5%BF%AB%E5%8D%B0-app-a14e20de10da"
    },
    {
      name: "anki-mcp-server",
      title: "Anki MCP Server",
      lang: "TypeScript",
      langColor: "#818cf8",
      summary: "擴充 Anki MCP Server，加入 Udemy Inbox、Codex 唯讀製卡與草稿驗證。",
      tags: ["MCP", "AI Agents", "TypeScript"],
      repo: "https://github.com/kuonumber/anki-mcp-server"
    },
    {
      name: "udemy-boost",
      title: "Udemy Boost",
      lang: "JavaScript",
      langColor: "#fbbf24",
      summary: "提升線上課程吸收效率的 Chrome 擴充功能，支援雙語字幕顯示、課程資源快速下載與個人化學習紀錄匯出。",
      tags: ["Chrome Extension", "Productivity"],
      repo: "https://github.com/kuonumber/udemy-boost"
    },
    {
      name: "photo-downloader",
      title: "Threads Photo Downloader",
      lang: "TypeScript",
      langColor: "#22d3ee",
      summary: "專為 Threads 設計的 Chrome 擴充套件，支援高畫質圖片批次抓取與自動分類歸檔，簡化素材整理流程。",
      tags: ["Chrome Extension", "TypeScript"],
      repo: "https://github.com/kuonumber/photo-downloader"
    },
    {
      name: "gmail_parser",
      title: "Gmail E-Invoice Pipeline",
      lang: "Python",
      langColor: "#34d399",
      summary: "自動化串接 Gmail 擷取台灣財政部電子發票通知信件，完成結構化解析、資料清理與消費明細統計分析。",
      tags: ["Python", "Data Pipeline", "Automation"],
      repo: "https://github.com/kuonumber/gmail_parser",
      article: "https://kuonumber.medium.com/gmail-%E7%9A%84%E9%9B%BB%E5%AD%90%E7%99%BC%E7%A5%A8%E4%BD%BF%E7%94%A8python%E7%9A%84%E4%B8%8B%E8%BC%89%E8%88%87%E5%88%86%E6%9E%90%E6%B5%81%E7%A8%8B%E5%88%86%E4%BA%AB-b68b6e2d46b6"
    }
  ],

  articles: [
    {
      title: "Breathing New Life into a 2016 Sony TV: Debloating Android TV 7.0 and Replacing the Launcher",
      date: "2026-10-29",
      displayDate: "Oct 2026",
      category: "Side Projects",
      lang: "EN",
      tags: ["Android TV", "ADB", "Open Source"],
      excerpt: "No root, no flashing, and nothing permanently removed — using ADB, CleanYourTV, and an Android 7 compatibility port to turn a 2016 Sony TV smooth again.",
      url: "https://kuonumber.medium.com/breathing-new-life-into-a-2016-sony-tv-debloating-android-tv-7-0-and-replacing-the-launcher-4453457f4ddb"
    },
    {
      title: "把舊印表機變成手機列印站：我做了一個「家用快印」App",
      date: "2026-10-24",
      displayDate: "Oct 2026",
      category: "Side Projects",
      lang: "繁中",
      tags: ["SwiftUI", "iOS", "AirPrint"],
      excerpt: "舊印表機沒有 AirPrint 也能無線列印！分享我如何透過 iPhone 與 Mac 橋接打造多檔整理與一鍵送印的「家用快印」App。",
      url: "https://kuonumber.medium.com/%E6%8A%8A%E8%88%8A%E5%8D%B0%E8%A1%A8%E6%A9%9F%E8%AE%8A%E6%88%90%E6%89%8B%E6%A9%9F%E5%88%97%E5%8D%B0%E7%AB%99-%E6%88%91%E5%81%9A%E4%BA%86%E4%B8%80%E5%80%8B-%E5%AE%B6%E7%94%A8%E5%BF%AB%E5%8D%B0-app-a14e20de10da"
    },
    {
      title: "讓 2016 年的 Sony 電視重獲新生：用 cleanyourtv 幫 Android TV 7.0 去廣告、換桌面",
      date: "2026-10-23",
      displayDate: "Oct 2026",
      category: "Side Projects",
      lang: "繁中",
      tags: ["Android TV", "cleanyourtv", "ADB"],
      excerpt: "記錄幫 2016 年 Sony KD-55X8500D 移除冗餘推薦列、替換清爽首頁的完整步驟與 Android 7.0 相容性調整心得。",
      url: "https://kuonumber.medium.com/%E8%AE%93-2016-%E5%B9%B4%E7%9A%84-sony-%E9%9B%BB%E8%A6%96%E9%87%8D%E7%8D%B2%E6%96%B0%E7%94%9F-%E7%94%A8-cleanyourtv-%E5%B9%AB-android-tv-7-0-%E5%8E%BB%E5%BB%A3%E5%91%8A-%E6%8F%9B%E6%A1%8C%E9%9D%A2-7c02fbd2bf56"
    },
    {
      title: "從 Mac 到 iPhone：用 SwiftUI、Google Sheets 與 Apps Script 做一個可多裝置同步的家事簿",
      date: "2026-10-23",
      displayDate: "Oct 2026",
      category: "Side Projects",
      lang: "繁中",
      tags: ["SwiftUI", "Apps Script", "Google Sheets"],
      excerpt: "一次走完 App 設計、Google Sheets 輕量後端、iPhone 實機簽章安裝，以及多裝置資料同步實戰踩坑紀錄。",
      url: "https://kuonumber.medium.com/%E5%BE%9E-mac-%E5%88%B0-iphone-%E7%94%A8-swiftui-google-sheets-%E8%88%87-apps-script-%E5%81%9A%E4%B8%80%E5%80%8B%E5%8F%AF%E5%A4%9A%E8%A3%9D%E7%BD%AE%E5%90%8C%E6%AD%A5%E7%9A%84%E5%AE%B6%E4%BA%8B%E7%B0%BF-3f48efa1216e"
    },
    {
      title: "Open WebUI x MCP：整合 MCP 後竟然能做這些事…",
      date: "2025-09-08",
      displayDate: "Sep 2025",
      category: "AI & MCP",
      lang: "繁中",
      tags: ["MCP", "Open WebUI", "Python"],
      excerpt: "實測使用 Open WebUI 搭配 mcpo 串接 Model Context Protocol（MCP）工具鏈，打造可擴展的本地 AI 助理工作流。",
      url: "https://kuonumber.medium.com/open-webui-x-mcp-%E6%95%B4%E5%90%88mcp%E5%BE%8C%E7%AB%9F%E7%84%B6%E8%83%BD%E5%81%9A%E9%80%99%E4%BA%9B%E4%BA%8B-fd34d5a0cf41"
    },
    {
      title: "技能密碼：AI 時代下的技能 M 型化反思",
      date: "2025-04-21",
      displayDate: "Apr 2025",
      category: "Reading & Life",
      lang: "繁中",
      tags: ["Book Review", "Career"],
      excerpt: "在自動化與標準化浪潮裡，重新思考專業深度、決策空間與持續學習的本質，整理閱讀《技能密碼》後的核心筆記。",
      url: "https://kuonumber.medium.com/%E6%8A%80%E8%83%BD%E5%AF%86%E7%A2%BC-3b41871508fd"
    },
    {
      title: "Volvo XC 90 Polestar 升級分享",
      date: "2025-04-18",
      displayDate: "Apr 2025",
      category: "Reading & Life",
      lang: "繁中",
      tags: ["Volvo", "Lifestyle"],
      excerpt: "實際升級 Volvo XC90 Polestar 動力優化後的駕馭感受、換檔反應差異與日常行駛體驗完整記錄。",
      url: "https://kuonumber.medium.com/volvo-xc-90-polestar-%E5%8D%87%E7%B4%9A%E5%88%86%E4%BA%AB-b6c657f3410e"
    },
    {
      title: "MacOS Notes 太陽春？試試 Pronote 解鎖進階筆記力",
      date: "2025-04-15",
      displayDate: "Apr 2025",
      category: "macOS & Tools",
      lang: "繁中",
      tags: ["macOS", "Productivity", "Notes"],
      excerpt: "讓 MacBook 更有生產力系列文：透過 Pronote 為 Apple 原生備忘錄補上進階格式、快捷指令與工作流整合。",
      url: "https://kuonumber.medium.com/macos-notes-%E5%A4%AA%E9%99%BD%E6%98%A5-%E8%A9%A6%E8%A9%A6-pronote-%E8%A7%A3%E9%8E%96%E9%80%B2%E9%9A%8E%E7%AD%86%E8%A8%98%E5%8A%9B-d9420deb215c"
    },
    {
      title: "Macbook 通用工具推薦",
      date: "2025-01-21",
      displayDate: "Jan 2025",
      category: "macOS & Tools",
      lang: "繁中",
      tags: ["macOS", "Workflow", "Tools"],
      excerpt: "精選日常開發與知識管理必裝的 macOS 效率工具清單，涵蓋視窗管理、剪貼簿歷史與開發環境調校。",
      url: "https://kuonumber.medium.com/macbook%E9%80%9A%E7%94%A8%E5%B7%A5%E5%85%B7%E6%8E%A8%E8%96%A6-4bf78e0f33ac"
    },
    {
      title: "完整的打包 Python 程式，使其變成可攜帶的執行檔",
      date: "2024-06-28",
      displayDate: "Jun 2024",
      category: "Python & Data",
      lang: "繁中",
      tags: ["Python", "Packaging", "CLI"],
      excerpt: "實作將 Python 腳本與相依套件完整打包成免環境安裝的獨立執行檔，解決跨機器交付與部署痛點。",
      url: "https://kuonumber.medium.com/%E5%AE%8C%E6%95%B4%E7%9A%84%E6%89%93%E5%8C%85python%E7%A8%8B%E5%BC%8F-%E4%BD%BF%E5%85%B6%E8%AE%8A%E6%88%90%E5%8F%AF%E6%94%9C%E5%B8%B6%E7%9A%84%E5%9F%B7%E8%A1%8C%E6%AA%94-a9d269040aec"
    },
    {
      title: "使用 Python 下載與分析 Gmail 電子發票流程分享",
      date: "2024-06-25",
      displayDate: "Jun 2024",
      category: "Python & Data",
      lang: "繁中",
      tags: ["Python", "Gmail API", "Data Analysis"],
      excerpt: "從財政部每月寄送的電子發票通知信出發，示範如何用 Python 自動下載、清洗資料並整理出完整消費明細報表。",
      url: "https://kuonumber.medium.com/gmail-%E7%9A%84%E9%9B%BB%E5%AD%90%E7%99%BC%E7%A5%A8%E4%BD%BF%E7%94%A8python%E7%9A%84%E4%B8%8B%E8%BC%89%E8%88%87%E5%88%86%E6%9E%90%E6%B5%81%E7%A8%8B%E5%88%86%E4%BA%AB-b68b6e2d46b6"
    },
    {
      title: "Run Windows on Macbook M3 Pro / 如何在 Macbook M3 上執行 Windows",
      date: "2024-06-03",
      displayDate: "Jun 2024",
      category: "macOS & Tools",
      lang: "繁中",
      tags: ["Apple Silicon", "Windows", "VM"],
      excerpt: "Apple Silicon M3 Pro 執行 Windows 11 ARM 的完整設定指南與實測方案比較，兼顧開發測試與日常軟體相容性。",
      url: "https://kuonumber.medium.com/run-windows-on-macbook-m3-pro-%E5%A6%82%E4%BD%95%E5%9C%A8macbook-m3%E4%B8%8A%E5%9F%B7%E8%A1%8Cwindows-fa22a59d5510"
    },
    {
      title: "用心於不交易讀後感",
      date: "2024-01-25",
      displayDate: "Jan 2024",
      category: "Reading & Life",
      lang: "繁中",
      tags: ["Book Review", "Investing"],
      excerpt: "閱讀林茂昌《用心於不交易》的重點整理，探討長期複利思維、風險控管與減少無效決策的投資紀律。",
      url: "https://kuonumber.medium.com/%E7%94%A8%E5%BF%83%E6%96%BC%E4%B8%8D%E4%BA%A4%E6%98%93%E8%AE%80%E5%BE%8C%E6%84%9F-5e34dcb8f883"
    },
    {
      title: "富爸爸窮爸爸－帶來的思維衝擊",
      date: "2024-01-15",
      displayDate: "Jan 2024",
      category: "Reading & Life",
      lang: "繁中",
      tags: ["Book Review", "Finance"],
      excerpt: "從資產與負債的定義出發，整理閱讀《富爸爸，窮爸爸》後對現金流結構與財務獨立觀念的啟發。",
      url: "https://kuonumber.medium.com/%E5%AF%8C%E7%88%B8%E7%88%B8%E7%AA%AE%E7%88%B8%E7%88%B8-%E5%B8%B6%E4%BE%86%E7%9A%84%E6%80%9D%E7%B6%AD%E8%A1%9D%E6%93%8A-87abcc367116"
    },
    {
      title: "攝影機的測試／設定指南（一）",
      date: "2024-01-05",
      displayDate: "Jan 2024",
      category: "Python & Data",
      lang: "繁中",
      tags: ["Computer Vision", "Camera", "Engineering"],
      excerpt: "電腦視覺實務筆記：系統化整理工業與網路攝影機的前置測試項目、曝光參數校準與影像品質評估要點。",
      url: "https://kuonumber.medium.com/%E6%94%9D%E5%BD%B1%E6%A9%9F%E7%9A%84%E6%B8%AC%E8%A9%A6-%E8%A8%AD%E5%AE%9A%E6%8C%87%E5%8D%97-%E4%B8%80-30593d4aa96b"
    }
  ]
};

// Medium slugs can change. Keep editorial metadata keyed by the stable post ID.
if (window.MEDIUM_ARTICLES) {
  const articles = window.KUO_DATA.articles;
  const curated = new Map(articles.map(a => [a.url.split("-").pop(), a]));
  for (const post of window.MEDIUM_ARTICLES) {
    const existing = curated.get(post.id);
    if (existing) {
      const { title, date, displayDate, url, cover } = post;
      Object.assign(existing, { title, date, displayDate, url, cover });
    } else {
      articles.push(post);
    }
  }
  articles.sort((a, b) => b.date.localeCompare(a.date));
}
