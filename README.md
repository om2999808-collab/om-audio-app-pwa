# 展樂音響設計中心｜Next.js PWA 範例

可安裝、可離線、含核心頁面占位（首頁、產品、預約試聽、服務註冊、報修、購物車）。

## 快速開始
```bash
npm install
npm run dev
```

- iOS：Safari → 分享 → 加入主畫面
- Android：Chrome 會出現「安裝 App」提示

## 技術
- Next.js 14（App Router） + TypeScript + TailwindCSS
- next-pwa（Service Worker / Cache）
- PWA：`public/manifest.webmanifest`、`next.config.mjs`

## 後續延伸
- 串接 WooCommerce / Supabase
- 藍新 NewebPay / TapPay 結帳
- 會員中心與推播（FCM）