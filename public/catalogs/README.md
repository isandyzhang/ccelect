# 型錄 PDF 與翻頁素材

1. 將 PDF 放到 `public/catalogs/<id>.pdf`（例如 `a.pdf`）
2. 執行：`node scripts/prepare-catalog-flipbook.mjs <id>`
3. 產出頁面圖於 `public/catalogs/<id>/pages/`
4. 對應內容頁（`src/content/pages/.../products/catalogs/<id>.md`）若仍為草稿，將 `draft` 改為 `false`
