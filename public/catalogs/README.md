# 型錄 PDF 與翻頁素材

1. 將原始 PDF 放到 `public/catalogs/`，保留檔名。
2. 執行 `node scripts/prepare-catalog-flipbook.mjs <id> "<原始檔名>.pdf"`。
3. 產出頁面圖於 `public/catalogs/<id>/pages/`
4. 對應內容頁（`src/content/pages/.../products/catalogs/<id>.md`）若仍為草稿，將 `draft` 改為 `false`
