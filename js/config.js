/* =====================================================================
 * 全站設定檔：所有基金會基本資料、圖片、外部資料來源只在這裡修改一次。
 * 規則：尚未確認的資料一律保留「（待填入）」，不要填入猜測值。
 * ===================================================================== */
window.SG = window.SG || {};

SG.config = {
  /* 正式上線時改為 false，即移除每頁頂端的「設計原型」提示條 */
  PROTOTYPE: true,

  /* 頁首是否顯示五大分類橫列選單。
   * false（目前）：桌機頁首只留 Logo、搜尋、「立即支持」（置右）；各分類由首頁橫幅下方的
   *        圖示選單、頁尾連結與網站導覽進入。手機／平板保留右上圖示選單按鈕。
   * true：桌機版頁首恢復五大分類＋展開式大選單（Mega Menu）。 */
  HEADER_NAV: false,

  SITE: {
    name: '切膚之愛基金會',
    fullName: '財團法人切膚之愛社會福利慈善事業基金會',
    nameEn: 'A Skin-Graft With Love Foundation',
    slogan: '愛人如己，把切膚之愛延續到每一個需要被照顧的家庭',
    address: '500 彰化縣彰化市博愛街53巷85號',
    phone: '04-7285420',
    phoneDisplay: '04-728-5420',
    fax: '04-7237673',
    email: 'D9098@cch.org.tw',
    hours: '服務時間：週一至週五（詳細時段待確認）',
    registration: '立案字號：內授中社字第0920072584號',
    fundraisingPermit: '勸募字號：衛部救字第1151363861號（複合型全人照護園區籌建計畫）',
    taxId: '統一編號：98661882',
    social: {
      facebook: 'https://www.facebook.com/sgwlf',
      youtube: 'https://www.youtube.com/channel/UCD_nQiLeOzjOw3W_VP7vlLg',
      line: '',
      instagram: '',
    },
  },

  /* ---------- 捐款管道（資料取自舊官網 donation.php；上線前須經財務組核對） ---------- */
  DONATION: {
    contact: '04-7285420 分機 1304、1306（財務組）',
    postal: { account: '2251-7405', name: '財團法人切膚之愛社會福利慈善事業基金會' },
    invoiceCode: '9866',
    ctbcAtm: '中國信託 ATM 選擇「點燃生命之火」→「切膚之愛基金會」',
    cheque: { payee: '財團法人切膚之愛社會福利慈善事業基金會', mailTo: '500 彰化縣彰化市博愛街53巷85號 切膚之愛基金會 財務組 收' },
    /* 現行藍新金流捐款頁 */
    online: {
      once: 'https://donate.newebpay.com/sgwlf/group_home_2023',
      monthlyMeal: 'https://donate.newebpay.com/Period/sgwlf/sgwlf-food-d',
      monthlyWig: 'https://donate.newebpay.com/Period/sgwlf/sgwlf-hair-d',
    },
    creditCardForm: 'https://www.sgwlf.org.tw/upload/file/信用卡捐款授權書.pdf',
    receiptNotice: '若您需要當年度捐款收據，請於 12 月 21 日前完成捐款程序。',
  },

  /* ---------- 圖片來源 ----------
   * 目前先使用從舊官網下載、放在 assets/img/ 的照片。
   * 要改用 Google Drive：把右邊的路徑換成 Drive 分享連結（或檔案 ID）即可，例如
   *   hero: 'https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing',
   * Drive 檔案需開放「知道連結的任何人」可檢視。
   */
  IMAGES: {
    logo: 'assets/img/logo.png',
    emblem: 'assets/img/fund-campus.png',
    hero: 'assets/img/svc-dementia.jpg',          /* 首頁主視覺：長輩開懷大笑 */
    heroGroup: 'assets/img/hero-3.jpg',           /* 首頁：日照中心團體照 */
    heroCare: 'assets/img/center-music.jpg',      /* 首頁：照服員陪伴音樂輔療 */
    story: 'assets/img/story.jpg',                /* 切膚之愛事蹟油畫 */
    campaign: 'assets/img/hero-2.jpg',            /* 攜手築愛募款橫幅 */
    'svc-longterm': 'assets/img/svc-longterm.jpg',
    'svc-homecare': 'assets/img/svc-homecare.jpg',
    'svc-meal': 'assets/img/svc-meal.jpg',
    'svc-dementia': 'assets/img/svc-dementia-2.jpg',
    'svc-banban': 'assets/img/svc-banban-2.jpg',
    'svc-caregiver': 'assets/img/svc-caregiver.jpg',
    'svc-independent': 'assets/img/center-lanmalie-2.jpg',
    'svc-cancer': 'assets/img/fund-wig.jpg',
    'svc-senior-uni': 'assets/img/svc-senior-uni.jpg',
    'svc-scholarship': 'assets/img/center-lianmayu.jpg',
    volunteer: 'assets/img/svc-dementia-3.jpg',
    donate: 'assets/img/fund-meal.jpg',
    founder: 'assets/img/center-weiailun.jpg',
    chairman: '',                                  /* 董事長照片（待提供） */
    ceo: '',                                       /* 執行長照片（待提供） */
  },

  /* ---------- Google Sheets（選用） ----------
   * 試算表「檔案 → 共用 → 發布到網路 → 選工作表 → CSV」，把網址貼在這裡
   * 空白時讀取 data/*.json
   */
  SHEETS: {
    newsCsv: '',
    donorsCsv: '',
  },

  /* ---------- Google Drive PDF：年報、財報 ----------
   * 在 data/transparency.json 的 driveId 欄位填檔案 ID 或分享連結即可
   */
};
