# GENSHU CHRONICLES — Godot 4 2D 遊戲專案

本目錄為《玄樞物語 · GENSHU CHRONICLES》的原創「星圖渾天（Astrolabe Neo-Celestial）」Godot 4 專案，採用 GDScript、WebGL 2.0 Compatibility 渲染器與單執行緒 HTML5 匯出架構，並透過 `JavaScriptBridge` 與 Next.js `/living-app` 雙向交換真實命理資料。

## 快速匯出至 `/living-app`

1. 安裝 Godot 4.3+ 與對應版本的 Web Export Templates。
2. 於專案根目錄執行：

```bash
npm run godot:export:web
```

3. 匯出完成後，`/living-app` 會自動偵測 `public/living-app/godot/index.html`（或環境變數 `NEXT_PUBLIC_GODOT_GAME_URL`）並切換至 Godot 4 WebAssembly 引擎執行，同時將 `/api/living-story-context` 命理資料即時注入 `NatalBridge`。
