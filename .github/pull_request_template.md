## 變更摘要
<!-- 簡述本次修改的動機、解決的問題或新增的能力 -->

## 變更類型
- [ ] `feat` 新功能 / 資料庫擴充
- [ ] `fix` Bug 修復 / 古法規則校正
- [ ] `perf` 效能與打包優化
- [ ] `style` UI/UX 與排版調整
- [ ] `refactor` 架構重構
- [ ] `docs` 文件與規範更新

## 必檢清單（Mandatory Checklist）
- [ ] 已於 Node.js >= 22 依變更類型選擇閘門：文件／文案用 `npm run verify:fast`（必要時加 `npm run docs:check`／`npm run map:check`）；引擎／資料用 `npm run verify`（`kb:audit` + `tarot:audit` + `sync:audit` + `design:audit` + 5 套 `test:engines` + `tsc --noEmit`）；視覺／路由用 `npm run gate`（verify + build + e2e）
- [ ] 視覺或路由變更已執行 `npm run build` 與 `npm run test:e2e`（Playwright 20 路由 × Desktop/Mobile × Yang/Yin 零錯誤、零 Hydration 警告、零水平溢位）；純文件批不必跑 build／e2e
- [ ] 未手改 `*.generated.ts`／`*.generated.md` 或 `<!-- AUTO-SYNC:* -->` 區塊
- [ ] 未在 `"use client"` 元件新增大型典籍資料庫靜態匯入，且未手動編輯 `*.generated.ts`
- [ ] 如涉及重大功能、型別或架構異動，已同步更新 `CHANGELOG.md` 與相關文件（參見 `docs/README.md`）
