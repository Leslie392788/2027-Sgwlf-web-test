# 切膚之愛基金會 新世代官網｜互動設計原型

財團法人切膚之愛社會福利慈善事業基金會官網改版的**介面原型**（供內部討論與發包參考，非正式網站）。
純前端 HTML + Tailwind CSS（預先建置成 `css/tailwind.css`）+ 原生 JavaScript。網站本身不需安裝任何東西即可運作。

## 頁面
| 檔案 | 內容 |
|---|---|
| `index.html` | 首頁：輪播橫幅、圖示快捷選單、雙軌入口、服務卡片、數據、消息、愛的故事 |
| `about.html` | 認識切膚：事蹟、宗旨、數字看切膚、大事紀、服務據點地圖、聯絡我們 |
| `services.html` | 服務項目：8 大服務（對象、內容、流程、專線） |
| `news.html` | 最新動態：分類頁籤、關鍵字搜尋、影音專區 |
| `donate.html` | 捐款與參與：捐款試算、捐款管道、方案、志工、人才招募、紀念商品 |
| `transparency.html` | 公開徵信：芳名錄查詢、勸募字號、年度財報、隱私權與資安政策 |
| `sitemap.html` | 網站導覽：快速鍵說明、全站架構 |

## 本機預覽
瀏覽器的安全限制讓直接雙擊 HTML 讀不到 `data/*.json`，請在專案資料夾執行：

```bash
python3 -m http.server 8000
```

再開 http://localhost:8000

## 發布到 GitHub Pages
GitHub 專案 → **Settings → Pages** → Source 選 **Deploy from a branch** → Branch 選 `main`、資料夾 `/ (root)` → Save。
約 1 分鐘後網址為 `https://<帳號>.github.io/<專案名稱>/`。

## 修改樣式（Tailwind）
網頁使用的 Tailwind 樣式已預先產生在 `css/tailwind.css`。**只有在 HTML／JS 裡新增或修改 Tailwind class 時**，才需要重新產生（需安裝 Node.js）：

```bash
npm install
```

```bash
npm run build:css
```

（依 Google Modern Web Guidance：不在瀏覽器端即時編譯 CSS，可大幅加快首屏顯示。）

## 修改內容
- **基金會資料、捐款帳號、圖片來源**：只改 `js/config.js`，全站自動套用。未確認的資料請寫「（待填入）」。
- **服務、據點、消息、徵信、橫幅、捐款頁內容**：`data/*.json`
- **桌機頁首主選單（8 項＋子選單）**：項目在 `js/components.js` 的 `SG.TOPNAV`；`js/config.js` → `HEADER_NAV` 可關閉
- **移除「設計原型」提示條**：`js/config.js` → `PROTOTYPE: false`

### 用 Google Drive 放照片
1. 照片上傳到 Drive，共用設定為「知道連結的任何人」可檢視。
2. 複製分享連結，貼到 `js/config.js` 的 `IMAGES`，例如 `hero: 'https://drive.google.com/file/d/xxxx/view?usp=sharing'`。
3. 網頁會自動轉成圖片網址；未填或載入失敗時顯示暖橘色佔位圖。

### 用 Google Sheets 管理最新消息
1. 試算表欄位：`id, date, category, title, summary, image, link`（同 `data/news.json`）。
2. 檔案 → 共用 → 發布到網路 → 選 CSV，複製網址。
3. 貼到 `js/config.js` 的 `SHEETS.newsCsv`。讀取失敗時自動改用 `data/news.json`。

## 無障礙
導盲磚與快速鍵（Alt+U／C／Z）、跳至主內容、瀏覽器縮放不破版、鍵盤焦點外框、表單標籤、回到頁首按鈕、輪播暫停鈕、減少動態效果支援。

## 網頁標準（Google Modern Web Guidance）
- 每頁設有內容安全政策（CSP），頁面腳本放在 `js/pages/`，不使用 inline script／onclick。
- 原型期間每頁加上 `noindex`，避免公開預覽被搜尋引擎收錄；正式上線時移除。
- 檢查舊式寫法：`npx -y modern-web-guidance@latest legacy-scan . --json`

詳細規範見 `CLAUDE.md`；交接與待辦見 `HANDOFF.md`。
