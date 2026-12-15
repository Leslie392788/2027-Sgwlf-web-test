# 交接紀錄（雲端 → 本機）

## 已完成
- `CLAUDE.md`：改版規範（含第 5 節實作補充：對比度、config.js、Drive 圖片、Sheets、本機預覽）
- `js/config.js`：已填入舊官網真實資料（地址、電話、傳真、統編、立案字號、勸募字號、劃撥帳號、發票愛心碼 9866、藍新金流捐款連結）
- `js/a11y.js`：字級三段、高對比、鍵盤焦點、導盲磚
- `js/data-loader.js`：JSON 載入、Google Sheets CSV、Google Drive 圖片（本機路徑或 Drive 連結皆可）
- `js/components.js`：原型提示條、雙層毛玻璃頁首 + Mega Menu、手機抽屜選單、頁尾、手機底部快捷列、進場動畫、數字跳動
- `css/custom.css`：設計系統、高對比模式、列印樣式
- `data/services.json`：舊站 8 大服務完整內容（長照、失智、半伴咖啡館、家照、樂翔居、咱e厝、松年大學、獎學金）
- `data/locations.json`：總會 + 5 家失智日照學苑 + 據點地址電話
- `data/news.json`：舊站 24 則消息 + 12 則愛的故事 + 12 期電子報 + 7 支影片
- `assets/img/`：從舊站下載並壓縮的照片（約 8 MB）

## 尚未完成
- `data/transparency.json`（財報清單、勸募徵信、芳名錄遮蔽範例）
- 7 個頁面 HTML：index / about / services / news / donate / transparency / sitemap
- README.md、截圖檢查、GitHub Pages 開啟

## 重要發現（與規範不同處，以舊站實際資料為準）
- 舊站服務項目沒有「燒燙傷關懷」「輔具」，實際為 8 項（見 services.json）
- 切膚之愛事蹟主角為蘭大衛醫師與夫人連瑪玉女士（1928）；高仁愛、魏愛倫、烈以利、籃瑪烈為日照學苑名稱
- 舊站沒有銀行電匯帳號，捐款管道為：線上（藍新金流）、現金、郵政劃撥、支票、電子發票、中信 ATM
- Logo 為綠色圓形徽章，主色仍依規範用橘色
- 白字放在 #F37021 上對比僅 2.9:1，實心按鈕改用 #C2410C

## 下一步（本機）
1. 用 Chrome 開 https://www.ncnu.edu.tw/ 研究版型（雲端環境因暨大 SSL 憑證鏈不完整而無法讀取）
2. 依暨大版型完成 7 個頁面
