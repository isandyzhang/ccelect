# 2026-12-19 廠拍與產品實拍上線

## 使用位置

中、英、日三語同步：

- 關於我們的「公司」頁籤：1636 模具加工、1643 加工中的模具、1656 熔接劑充填。
- Exoweld 總覽與 W 系列已移除「熔接實品」區塊。保留素材 1619 三種接點、1622 T 形、1624 十字。
- 一般接地材料銅排卡片：DA011 第 2 張的 AI 整理版、原始實拍與既有示意圖。內文說明 EBD450 組件，規格需洽業務。

## 素材處理

製造現場三張保留實際場景，只做 EXIF 轉正、最長邊 1400px 與 WebP 編碼。熔接實品三張另以內建 image_gen 整理背景為暖淺灰色，保留手部、束帶及接點粗糙外觀；原始照片與未整理的 WebP 均保留。整理版使用 `*-retouched.webp`。成品位於 `src/assets/images/ccelect/factory/`、`src/assets/images/ccelect/products/joint-samples/`。

銅排使用內建 image_gen，清理背景並調整曝光，保留原始實拍作為第二張對照。AI 圖不作尺寸或細部刻字的判讀依據。兩張網頁版最長邊 1600px：

- `src/assets/images/ccelect/products/copper-busbar/ebd450-retouched.webp`
- `src/assets/images/ccelect/products/copper-busbar/ebd450-original.webp`

原始來源：`assets/source/ccelect/inventory/d-銅排與礙子/DA011 銅排EBD450(6Tx50x450) 2.jpg`。

### 內建 image_gen 提示詞

> Use case: precise-object-edit. Edit target: attached actual copper grounding busbar photo. For a professional industrial product website, change only the ribbed dirty tabletop background to a clean very pale neutral gray studio background and improve exposure subtly. Preserve exact product geometry, six upright threaded terminals, three low support bolts, three black insulators, metal base rail and its holes, all positions, original camera angle, aspect ratio, actual surface scratches, and existing markings. Keep the full product in frame. Do not invent text, remove scratches, redesign hardware or change material. Photographic, no added labels, no watermark. Subtle soft contact shadow.

## 熔接實品背景整理提示詞

使用內建 image_gen。三張均要求只整理背景，保留實品位置、銅線、束帶、氧化色、接點凹凸、切面與手部；生成結果經目視對照，非逐像素無損處理。

共用要求：

> Edit only the background of this actual weld photograph to a plain warm light gray matte background. Preserve portrait framing and the exact positions and size of every foreground object. Preserve every copper strand, white cable tie, rough weld pore, irregular joint shape, oxidation, cut end, scratch and discoloration exactly; do not polish or repair the product. No added text or objects.

- 三種接點：Keep all three samples in their original arrangement and natural contact shadows; remove boxes, bags, table edge and floor.
- T 形：Keep the foreground hand, wrist, skin texture and held sample unchanged. Remove all papers, boxes, background samples and table clutter. Keep the short upward stub as photographed; do not invent a branch.
- 十字：Preserve the foreground hand, wrist and black sleeve exactly, skin texture and pose, and the held cross weld sample. Replace EVERYTHING behind the hand and held sample (papers, boxes, tape, tabletop, other sample pieces) with a plain matte warm light gray background. Preserve the four conductor arms and visible cut ends precisely.
