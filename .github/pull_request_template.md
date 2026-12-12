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
- [ ] 已於 Node.js >= 22 執行 `npm run verify`（`kb:audit` + 16/16 `test:engines` + `tsc --noEmit`）且全數通過
- [ ] 已執行 `npm run build` 且所有靜態頁面與 API 路由編譯成功
- [ ] UI 變更已確認日間「宣紙墨韻」與夜間「墨玉金箋」雙主題對比與手機版排版正常
- [ ] 未在 `"use client"` 元件新增大型典籍資料庫靜態匯入，且未手動編輯 `*.generated.ts`
- [ ] 如涉及重大功能或架構異動，已同步更新 `CHANGELOG.md` 與相關文件
