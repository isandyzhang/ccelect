---
_schema: default
permalink:
title: 關於我們
description: 集集電工業成立於 1979 年，製造接地用鋁熱熔接材料與模具，並提供測量與設計諮詢。
keywords:
  - 集集電工業
  - 公司沿革
  - ISO 9001
  - UL E305374
pageSections:
  - _component: page-sections/heroes/hero-center
    eyebrowIcon:
      _component: building-blocks/core-elements/icon
      name: building-office-2
      size: 2xl
      color: brand
      background: true
    eyebrowText: 關於集集電
    heading: 接地材料與技術<br /><span class="highlight-text">始於 1979</span>
    headingSize: 3xl
    subtext: 鋁熱熔接系統、接地與避雷材料，以及現場測量與設計諮詢。
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: 查看產品
        hideText: false
        link: /products/
        iconName: arrow-right
        iconPosition: after
        variant: primary
        size: md
      - _component: building-blocks/core-elements/button
        text: 聯絡業務部
        hideText: false
        link: /contact/
        iconName: arrow-right
        iconPosition: after
        variant: tertiary
        size: md
    image: {}
    icons: []
    backgroundDecoration: false
    sectionHeight: default
    maxContentWidth: lg
    colorScheme: inherit
    backgroundColor: highlight-grid
    contentBackground: true
    verticalOffset:
      size: nav-height
      direction: back
    rounded: false
    paddingVertical: md
  - _component: page-sections/builders/custom-section
    id: about-tabs
    maxContentWidth: 2xl
    paddingHorizontal: md
    paddingVertical: sm
    colorScheme: light
    backgroundColor: base
    contentBackground: false
    rounded: false
    contentSections:
      - _component: building-blocks/wrappers/content-selector
        navigationPosition: top
        hashNavigation: true
        items:
          - _component: building-blocks/wrappers/content-selector/content-selector-item
            title: 公司
            hashId: company
            contentSections:
              - _component: page-sections/builders/custom-section
                maxContentWidth: 2xl
                paddingHorizontal: md
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                contentBackground: false
                rounded: false
                contentSections:
                  - _component: building-blocks/core-elements/simple-text
                    text: 公司
                    alignmentHorizontal: center
                    size: sm
                  - _component: building-blocks/core-elements/heading
                    level: h2
                    size: lg
                    alignmentHorizontal: center
                    text: 集集電工業股份有限公司
                  - _component: building-blocks/core-elements/text
                    alignmentHorizontal: start
                    text: >-
                      集集電工業股份有限公司成立於 1979 年，製造接地用鋁熱熔接材料與石墨模具。1981 年通過台電型式試驗。1987 年與美國 ERICO 技術合作，並提供接地設計、土壤電阻測量與現場施工。1999 年熔接試樣通過 UL 檢驗（File E305374）。品質系統自 2003 年起依 ISO 9001 運作。
              - _component: page-sections/features/feature-grid
                id: factory-manufacturing
                eyebrowText: 廠內製造
                heading: 從石墨模具到熔接劑
                subtext: 走進集集電的製造現場，查看模具加工與熔接劑充填。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 石墨模具加工
                      description: 廠內石墨模具加工現場。
                      image:
                        source: /src/assets/images/ccelect/factory/mold-machining.webp
                        alt: 石墨模具加工
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 加工中的模具
                      description: 工作台上的石墨模具與加工工具。
                      image:
                        source: /src/assets/images/ccelect/factory/molds-on-bench.webp
                        alt: 加工中的模具
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 熔接劑充填
                      description: 熔接劑充填作業實景。
                      image:
                        source: /src/assets/images/ccelect/factory/weld-powder-filling.webp
                        alt: 熔接劑充填
                        aspectRatio: landscape
                        rounded: true
                  gridMaxWidth: 2xl
                  gridBackgroundMaxWidth: none
                  backgroundColor: base
                maxContentWidth: 2xl
                paddingVertical: 2xl
                backgroundColor: base
              - _component: page-sections/info-blocks/timeline
                eyebrowIcon: {}
                eyebrowText: 公司沿革
                heading: 接地專業的累積
                subtext: 主要里程碑。認證與測試以正式文件為準。
                maxContentWidth: 2xl
                backgroundColor: surface-linear-gradient
                colorScheme: light
                paddingVertical: 4xl
                items:
                  - icon:
                      name: building-office-2
                      color: brand
                    date: '1979'
                    heading: 公司創立
                    text: 從接地銅線鋁熱熔接材料與器材的製造、銷售開始發展。
                  - icon:
                      name: check-badge
                      color: brand
                    date: '1981'
                    heading: 台電型式試驗
                    text: 熔接產品於桃園完成由台電相關人員參與的 type test，並取得認同。
                  - icon:
                      name: user-group
                      color: brand
                    date: '1987'
                    heading: ERICO 技術合作
                    text: 與美國 ERICO 合作並進行技術移轉，業務延伸至接地技術設計諮詢與土壤電阻測量。
                  - icon:
                      name: wrench-screwdriver
                      color: brand
                    date: '1990'
                    heading: 現場工程與測量
                    text: 開始從事接地工程現場施作及完工後測量服務。
                  - icon:
                      name: circle-stack
                      color: brand
                    date: '1993'
                    heading: 化學式接地極
                    text: 引進 Chemical Rod 處理方式，支援複雜環境的接地改善與工程評估。
                  - icon:
                      name: shield-check
                      color: brand
                    date: '1999'
                    heading: UL 熔接試樣檢驗
                    text: 熔接樣品通過 UL 安規檢驗，File E305374。
                  - icon:
                      name: document-check
                      color: brand
                    date: '2000'
                    heading: ISO 9002
                    text: 取得 ISO 9002 品質系統認證，並持續建立品質管理流程。
                  - icon:
                      name: document-check
                      color: brand
                    date: '2003'
                    heading: ISO 9001
                    text: 品質系統轉為 ISO 9001；現行證書版本另列於認證區。
              - _component: page-sections/features/business-scope
                eyebrowText: 營業項目
                heading: 四大業務範圍
                subtext: 材料、施工與現場測試。
                items:
                  - id: weld
                    figure: '01'
                    title: 接地用鋁熱熔接劑與模具
                    description: 製造與銷售鋁熱熔接劑及石墨模具，用於銅導體的永久接合。
                  - id: rod
                    figure: '02'
                    title: 電解式接地棒
                    description: 供應並施作電解式接地棒，對應土壤條件較差時的長期接地需求。
                  - id: lightning
                    figure: '03'
                    title: 避雷材料
                    description: 製造與銷售避雷針與相關組件。
                  - id: test
                    figure: '04'
                    title: 接地測試
                    description: 現場接地電阻與土壤電阻率測量。
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: 公司基本資料
                heading: 企業概況
                subtext: 公司資料。
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: 項目
                      hideText: false
                    - text: 內容
                      hideText: false
                  sections:
                    - sectionName: 概況
                      rows:
                        - cells:
                            - 創立年份
                            - '1979'
                        - cells:
                            - 商業型態
                            - OEM Manufacturer、Exporter/Agent、Value Added Reseller
                        - cells:
                            - 主要商品
                            - 銅線熱熔接材料、避雷針、避雷針組件、接地電阻測量、系統設計諮詢
                        - cells:
                            - 總公司所在國家
                            - 台灣
              - _component: page-sections/builders/custom-section
                maxContentWidth: 2xl
                paddingHorizontal: md
                paddingVertical: 2xl
                colorScheme: light
                backgroundColor: base
                contentBackground: false
                rounded: false
                contentSections:
                  - _component: building-blocks/wrappers/accordion
                    items:
                      - title: 主要客戶（節錄）
                        contentSections:
                          - _component: building-blocks/core-elements/text
                            text: 台灣電力公司、中國鋼鐵、台積電、聯華電子、台塑集團、中國石油、台灣高鐵、台北捷運、高雄捷運、台灣鐵路局、香港中華電力、香港機場，以及美國 SRP、Southern Power、NASA、PG&E 等。
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: 技術支援
                heading: 對應不同階段的工程需求
                subtext: 選型、測量、訓練與供貨。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 產品規格與選型
                      description: 依導體材質、線徑、接點形式與施工環境確認熔模、熔接劑及接地組件。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: magnifying-glass
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 測量與系統設計
                      description: 釐清土壤條件、接地需求與驗收方式，提供測量及設計諮詢。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: adjustments-horizontal
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 技術與教育訓練
                      description: 提供操作示範、錯誤修正、熔接品質判斷與材料工法說明。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: academic-cap
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 報價與專案協調
                      description: 整理規格、數量與時程需求，協助材料供應及現場服務銜接。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: clipboard-document-check
                        size: 2xl
                        color: brand
                        background: true
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: surface-linear-gradient
                contentBackground: false
                rounded: false
          - _component: building-blocks/wrappers/content-selector/content-selector-item
            title: 認證
            hashId: certifications
            contentSections:
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: 認證
                heading: 品質證書與相關標準
                subtext: ISO 9001:2015 為公司品質管理系統認證。UL 467、IEEE 837、IEEE 80、IEEE 1100 與 NEC Article 250 為工程參考標準，適用版本依專案規範確認。
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: 認証
                      hideText: false
                    - text: 頒授日期
                      hideText: false
                  sections:
                    - sectionName: ISO認證
                      rows:
                        - cells:
                            - ISO 9001:2015
                            - 證書所載（效期至 2026-11-25，以 QR 驗證為準）
                        - cells:
                            - UL 467
                            - —
                        - cells:
                            - IEEE Std. 837
                            - —
                        - cells:
                            - IEEE Std. 80
                            - —
                        - cells:
                            - IEEE Std. 1100
                            - —
                        - cells:
                            - NEC Article 250
                            - —
              - _component: page-sections/builders/custom-section
                maxContentWidth: 2xl
                paddingHorizontal: md
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: surface-linear-gradient
                contentBackground: false
                rounded: false
                contentSections:
                  - _component: building-blocks/core-elements/heading
                    level: h3
                    size: md
                    alignmentHorizontal: center
                    text: ISO 9001:2015
                  - _component: building-blocks/core-elements/image
                    source: /src/assets/images/ccelect/certifications/iso-9001-2015-certificate.jpg
                    alt: 集集電工業 ISO 9001:2015 品質管理系統證書
                    aspectRatio: landscape
                    rounded: true
                  - _component: building-blocks/core-elements/text
                    alignmentHorizontal: center
                    text: 適用於熱熔接連接系統之設計與製造。證書狀態以 QR 碼驗證為準。
          - _component: building-blocks/wrappers/content-selector/content-selector-item
            title: 認證機構測試
            hashId: agency-tests
            contentSections:
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: 認證機構測試
                heading: 歷史試驗紀錄與照片
                subtext: 歷史試驗照片。結論以原始試驗紀錄為準。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 台電型式試驗
                      description: 於桃園大東電線電纜完成熔接產品 type test，台電相關人員參與。
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-1.jpg
                        alt: 1981 年台電型式試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 台電型式試驗（二）
                      description: 型式試驗現場紀錄照片。
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-2.jpg
                        alt: 1981 年台電型式試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL 熔接試樣檢驗
                      description: 54 種接頭接受大電流試驗，UL File E305374。
                      image:
                        source: /src/assets/images/ccelect/testing/ul-1.jpg
                        alt: UL 熔接試樣大電流試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL 熔接試樣檢驗（二）
                      description: UL 大電流試驗現場紀錄。
                      image:
                        source: /src/assets/images/ccelect/testing/ul-2.jpg
                        alt: UL 熔接試樣大電流試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 年大電流試驗
                      description: AWG 4/0 電纜與螺栓熱熔接試樣固定於試驗台架後進行大電流測試。
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-1.jpg
                        alt: 熱熔接接點大電流試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: beaker
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 年大電流試驗（二）
                      description: 大電流試驗台架與試樣特寫。
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-2.jpg
                        alt: 熱熔接接點大電流試驗歷史照片
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: beaker
                        size: 2xl
                        color: brand
                        background: true
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                contentBackground: false
                rounded: false
  - _component: page-sections/ctas/cta-center
    id: contact-cta
    eyebrowIcon: {}
    eyebrowText: 與業務部討論
    heading: 從需求與現場條件開始
    subtext: "[ee48dacc-ccelect.isandyzhang.workers.dev](https://ee48dacc-ccelect.isandyzhang.workers.dev/) · 106 台北市雲和街 2-2 號 · 886-2-23632992 · cce@ccelect.com.tw"
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: 聯絡我們
        hideText: false
        link: /contact/
        iconName: arrow-right
        iconPosition: after
        variant: primary
        size: md
    maxContentWidth: xl
    paddingVertical: 2xl
    colorScheme: dark
    backgroundColor: highlight-radial-gradient
    contentBackground: false
    rounded: false
---
