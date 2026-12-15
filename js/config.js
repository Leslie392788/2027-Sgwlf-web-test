/* =====================================================================
 * 全站設定檔：所有基金會基本資料、圖片、外部資料來源只在這裡修改一次。
 * 規則：尚未確認的資料一律保留「（待填入）」，不要填入猜測值。
 * ===================================================================== */
window.SG = window.SG || {};

SG.config = {
  /* 正式上線時改為 false，即移除每頁頂端的「設計原型」提示條 */
  PROTOTYPE: true,

  SITE: {
    name: '切膚之愛基金會',
    fullName: '財團法人彰化基督教醫院切膚之愛社會福利慈善事業基金會',
    nameEn: 'Changhua Christian Hospital Skin Graft Love Social Welfare Foundation',
    slogan: '把愛，延續到每一個需要被照顧的家庭',
    address: '彰化市（待填入完整地址）',
    phone: '04-0000-0000',          /* （待填入）總會電話，tel: 連結會自動產生 */
    phoneDisplay: '04-XXXX-XXXX（待填入）',
    fax: '04-XXXX-XXXX（待填入）',
    email: 'service@（待填入）',
    hours: '週一至週五 08:00–17:00（待確認）',
    registration: '立案字號：（待填入）',
    fundraisingPermit: '衛福部勸募許可文號：（待填入）',
    taxId: '統一編號：（待填入）',
    social: {
      facebook: '#',
      youtube: '#',
      line: '#',
      instagram: '#',
    },
  },

  /* ---------- 捐款管道（上線前須經會計／主管雙重核對） ---------- */
  DONATION: {
    postal: { account: 'XXXXXXXX（待填入）', name: '（戶名待填入）' },
    bank: {
      bank: '（銀行名稱待填入）',
      branch: '（分行待填入）',
      code: 'XXX',
      account: 'XXXX-XXXX-XXXX（待填入）',
      name: '（戶名待填入）',
    },
    invoiceCode: 'XXXXX（待填入）',
    onlineUrl: '',                  /* 正式金流頁面網址；空白時顯示原型提示 */
  },

  /* ---------- Google Drive 圖片 ----------
   * 1. 照片上傳到 Google Drive，共用設定改為「知道連結的任何人」可檢視
   * 2. 對檔案按「共用 → 複製連結」，把整串連結或檔案 ID 貼在下方
   *    例：'https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing'
   * 3. 空白時自動顯示暖橘佔位圖
   */
  IMAGES: {
    logo: '',
    hero: '',             /* 首頁主視覺：長輩與照顧者溫暖互動情境 */
    heroAlt: '',          /* 首頁主視覺第二張（輪播） */
    story: '',            /* 切膚之愛緣起：歷史照片 */
    founder: '',          /* 認識切膚頁：創辦精神 */
    chairman: '',         /* 董事長照片 */
    ceo: '',              /* 執行長照片 */
    'svc-dementia': '',
    'svc-burn': '',
    'svc-homecare': '',
    'svc-caregiver': '',
    'svc-aids': '',
    volunteer: '',
    donate: '',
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
