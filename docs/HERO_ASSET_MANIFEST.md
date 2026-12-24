# GENSHU · 玄樞 — 首頁 Hero 視覺資產語意清單

> 本清單記錄 `public/hero/` 下全部 **54 件** `4:5` 首頁視覺 SVG 資產的語意分類、陰陽氛圍（`mood`）、文字排版錨點（`layout`）、明暗對比色調（`tone`）與節氣／節慶歸屬。
> 執行期定義單一來源為 [`../src/components/home/GenshuHero.tsx`](../src/components/home/GenshuHero.tsx)（`HERO_VARIANTS`），Open Graph 季節選圖見 [`../src/app/opengraph-image.tsx`](../src/app/opengraph-image.tsx)。

## 總覽統計

| 分類 | 件數 | 檔名規則 | 選圖與用途 |
| :--- | :--- | :--- | :--- |
| 節氣專圖 | 5 | `genshu-hero-{f\|summer\|autumn\|dongzhi\|xiaohan}.svg` | 當令節氣優先命中，同步作為首頁 OG 季節封面 |
| 節慶專圖 | 12 | `genshu-hero-{christmas\|valentine\|halloween\|easter\|newyear\|lunar-newyear}*.svg` | 節慶期間優先命中，涵蓋三獸群像、單獸與人形進化 |
| 角色場景系列 | 8 | `genshu-hero-{xuanhu\|yaoni\|shuhe\|trio}-*.svg` | 具名敘事場景，依陰陽主題隨機輪播 |
| 墨金系列 | 3 | `genshu-hero-inkgold-{xuanhu\|yaoni\|shuhe}.svg` | 雙面通用（`both`）水墨鎏金風格單獸立繪 |
| 藝廊特輯 | 5 | `genshu-hero-{q\|r\|x\|y\|aa}.svg` | `gallery: true` 東西方神獸典藏特輯 |
| 基礎季節與光影池（字母代號） | 21 | `genshu-hero-{a..e,g..p,s..w,z}.svg` | 早期字母代號池，維持路徑相容並依 `mood`／`season` 輪播 |
| **合計** | **54** | `public/hero/genshu-hero-*.svg` | 全數註冊於 `HERO_VARIANTS`，無孤立檔 |

## 1. 節氣專圖（5 件）

| ID | 檔案 | 中文語意 | 節氣／季節 | 陰陽（mood） | 構圖（layout） | 色調（tone） | 備註 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `f` | `genshu-hero-f.svg` | 春日花園 | 春分（春） | `yang` | `top` | `light` | 亦作 2–4 月 OG 封面 |
| `summer` | `genshu-hero-summer.svg` | 夏至荷塘 | 夏至（夏） | `yang` | `top` | `light` | 亦作 5–7 月 OG 封面 |
| `autumn` | `genshu-hero-autumn.svg` | 秋分楓桂 | 秋分（秋） | `both` | `left` | `light` | 亦作 8–10 月 OG 封面 |
| `dongzhi` | `genshu-hero-dongzhi.svg` | 冬至雪夜 | 冬至（冬） | `yin` | `left` | `light` | 亦作 11–12 月 OG 封面 |
| `xiaohan` | `genshu-hero-xiaohan.svg` | 小寒霜梅 | 小寒（冬） | `yang` | `top` | `light` | 亦作 1 月 OG 封面 |

## 2. 節慶專圖（12 件）

| ID | 檔案 | 中文語意 | 節慶（季節） | 陰陽（mood） | 構圖（layout） | 色調（tone） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `christmas` | `genshu-hero-christmas.svg` | 聖誕三獸 | 聖誕節（冬） | `both` | `top` | `light` |
| `christmas-xuanhu` | `genshu-hero-christmas-xuanhu.svg` | 聖誕玄小狐 | 聖誕節（冬） | `yin` | `top` | `light` |
| `christmas-yaoni` | `genshu-hero-christmas-yaoni.svg` | 聖誕窯小猊 | 聖誕節（冬） | `yang` | `top` | `light` |
| `christmas-xuanhu-window` | `genshu-hero-christmas-xuanhu-window.svg` | 聖誕玄小狐窗邊 | 聖誕節（冬） | `both` | `top` | `light` |
| `christmas-yaoni-hearth` | `genshu-hero-christmas-yaoni-hearth.svg` | 聖誕窯小猊壁爐 | 聖誕節（冬） | `yang` | `top` | `light` |
| `christmas-shuhe-market` | `genshu-hero-christmas-shuhe-market.svg` | 聖誕樞小鶴市集 | 聖誕節（冬） | `yin` | `top` | `dark` |
| `christmas-rooftop` | `genshu-hero-christmas-rooftop.svg` | 聖誕三獸屋頂 | 聖誕節（冬） | `yin` | `top` | `dark` |
| `newyear-shuhe` | `genshu-hero-newyear-shuhe.svg` | 元旦樞小鶴 | 元旦（冬） | `yang` | `top` | `light` |
| `lunar-newyear-yaoni` | `genshu-hero-lunar-newyear-yaoni.svg` | 新年窯小猊守門 | 農曆新年（春） | `yang` | `top` | `light` |
| `valentine` | `genshu-hero-valentine.svg` | 情人節人形進化 | 情人節（春） | `yang` | `top` | `light` |
| `easter` | `genshu-hero-easter.svg` | 復活節人形進化 | 復活節（春） | `yang` | `top` | `light` |
| `halloween` | `genshu-hero-halloween.svg` | 萬聖三獸 | 萬聖節（秋） | `yin` | `top` | `dark` |

## 3. 角色場景系列（8 件）

| ID | 檔案 | 中文語意 | 陰陽（mood） | 構圖（layout） | 色調（tone） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `xuanhu-starriver` | `genshu-hero-xuanhu-starriver.svg` | 玄小狐踏星河 | `yin` | `top` | `dark` |
| `xuanhu-observatory` | `genshu-hero-xuanhu-observatory.svg` | 玄小狐天文台 | `yin` | `top` | `dark` |
| `yaoni-kiln` | `genshu-hero-yaoni-kiln.svg` | 窯小猊守窯 | `both` | `top` | `light` |
| `yaoni-rain-alley` | `genshu-hero-yaoni-rain-alley.svg` | 窯小猊雨夜守巷 | `yin` | `top` | `dark` |
| `shuhe-dive` | `genshu-hero-shuhe-dive.svg` | 樞小鶴穿雲 | `yang` | `top` | `light` |
| `shuhe-lighthouse` | `genshu-hero-shuhe-lighthouse.svg` | 樞小鶴燈塔送信 | `yang` | `top` | `light` |
| `trio-study` | `genshu-hero-trio-study.svg` | 三獸書房夜讀 | `yin` | `top` | `dark` |
| `trio-crystal-cave` | `genshu-hero-trio-crystal-cave.svg` | 三獸青瓷礦洞 | `yin` | `top` | `dark` |

## 4. 墨金系列（3 件）

| ID | 檔案 | 中文語意 | 陰陽（mood） | 構圖（layout） | 色調（tone） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `inkgold-xuanhu` | `genshu-hero-inkgold-xuanhu.svg` | 墨金玄小狐溪亭 | `both` | `top` | `light` |
| `inkgold-yaoni` | `genshu-hero-inkgold-yaoni.svg` | 墨金窯小猊窯院 | `both` | `top` | `light` |
| `inkgold-shuhe` | `genshu-hero-inkgold-shuhe.svg` | 墨金樞小鶴江面送信 | `both` | `top` | `light` |

## 5. 藝廊特輯（5 件，`gallery: true`）

| ID | 檔案 | 中文語意 | 陰陽（mood） | 構圖（layout） | 色調（tone） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `q` | `genshu-hero-q.svg` | 藝廊・西方獅鷲 | `both` | `top` | `light` |
| `r` | `genshu-hero-r.svg` | 藝廊・東方九尾 | `both` | `top` | `light` |
| `x` | `genshu-hero-x.svg` | 藝廊・東方青龍 | `yang` | `top` | `light` |
| `y` | `genshu-hero-y.svg` | 藝廊・西方獨角獸 | `yin` | `top` | `dark` |
| `aa` | `genshu-hero-aa.svg` | 藝廊・鳳凰與樞小鶴 | `yang` | `top` | `light` |

## 6. 基礎季節與光影池（21 件，字母代號保留相容）

| ID | 檔案 | 中文語意 | 季節 | 陰陽（mood） | 構圖（layout） | 色調（tone） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `a` | `genshu-hero-a.svg` | 陽面晨光 | 春 | `yang` | `top` | `light` |
| `b` | `genshu-hero-b.svg` | 陰面月夜 | 冬 | `yin` | `left` | `dark` |
| `c` | `genshu-hero-c.svg` | 陰陽光界 | 通用 | `both` | `bottom` | `dark` |
| `d` | `genshu-hero-d.svg` | 晨光雲河 | 通用 | `yang` | `top` | `light` |
| `e` | `genshu-hero-e.svg` | 星夜山巔 | 通用 | `yin` | `left` | `dark` |
| `g` | `genshu-hero-g.svg` | 清晨三獸 | 通用 | `yang` | `top` | `light` |
| `h` | `genshu-hero-h.svg` | 秋日黃昏 | 秋 | `both` | `left` | `light` |
| `i` | `genshu-hero-i.svg` | 星河夜 | 通用 | `yin` | `top` | `dark` |
| `j` | `genshu-hero-j.svg` | 夏荷清晨 | 夏 | `yang` | `top` | `light` |
| `k` | `genshu-hero-k.svg` | 三獸雲巔 | 通用 | `yang` | `bottom` | `light` |
| `l` | `genshu-hero-l.svg` | 玄小狐春櫻 | 春 | `yang` | `top` | `light` |
| `m` | `genshu-hero-m.svg` | 雙獸月夜 | 通用 | `yin` | `left` | `dark` |
| `n` | `genshu-hero-n.svg` | 窯小猊單隻 | 春 | `yang` | `top` | `light` |
| `o` | `genshu-hero-o.svg` | 玄小狐與樞小鶴 | 通用 | `yang` | `top` | `light` |
| `p` | `genshu-hero-p.svg` | 早春梅溪三獸 | 春 | `yang` | `top` | `light` |
| `s` | `genshu-hero-s.svg` | 夏荷竹三獸 | 夏 | `yang` | `top` | `light` |
| `t` | `genshu-hero-t.svg` | 秋楓晚三獸 | 秋 | `both` | `top` | `light` |
| `u` | `genshu-hero-u.svg` | 秋日楓溪三獸 | 秋 | `both` | `top` | `light` |
| `v` | `genshu-hero-v.svg` | 夏日竹溪三獸 | 夏 | `yang` | `top` | `light` |
| `w` | `genshu-hero-w.svg` | 冬雪夜三獸 | 冬 | `yin` | `top` | `dark` |
| `z` | `genshu-hero-z.svg` | 玄小狐人形進化 | 通用 | `yang` | `top` | `light` |

## 命名與擴充規範

1. 新增 Hero 資產一律採語意化檔名：`genshu-hero-{category}-{slug}.svg`（如 `genshu-hero-chunfen-trio.svg`、`genshu-hero-shuhe-bamboo.svg`），不再新增單字母代號。
2. 既有 `a`–`aa` 檔名維持不變以保留瀏覽器快取與外部書籤相容；語意對照以本清單與 `HERO_VARIANTS` 為準。
3. 圖片嚴禁內嵌 AI 生成文字，品牌字標 `GENSHU · 玄樞` 與節氣暖句統一由 `GenshuHero.tsx` 真排版疊加。
