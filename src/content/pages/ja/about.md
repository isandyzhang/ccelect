---
_schema: default
permalink:
title: 会社概要
description: 集集電工業は 1979 年創業。接地用テルミット溶接材料と金型を製造し、測定と設計コンサルティングを提供します。
keywords:
  - 集集電工業
  - 会社沿革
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
    eyebrowText: 集集電について
    heading: 接地材料と技術<br /><span class="highlight-text">1979 年創業</span>
    headingSize: 3xl
    subtext: テルミット溶接システム、接地・避雷材料、現場測定と設計コンサルティング。
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: 商品を見る
        hideText: false
        link: /ja/products/
        iconName: arrow-right
        iconPosition: after
        variant: primary
        size: md
      - _component: building-blocks/core-elements/button
        text: 営業部へ
        hideText: false
        link: /ja/contact/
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
            title: 会社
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
                    text: 会社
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
                      集集電工業は 1979 年に創業し、接地用テルミット溶接材料と黒鉛金型を製造しています。1981 年に台湾電力のタイプ試験に合格。1987 年に米国 ERICO と技術提携し、接地設計、土壌抵抗率測定、現場施工を提供しています。1999 年に溶接試料が UL 試験に合格（File E305374）。品質システムは 2003 年から ISO 9001 で運用しています。
              - _component: page-sections/features/feature-grid
                id: factory-manufacturing
                eyebrowText: 製造現場
                heading: 石墨金型から溶接剤まで
                subtext: 集集電の工場で行う石墨金型の加工と溶接剤の充填をご紹介します。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 石墨金型の加工
                      description: 工場内での石墨金型加工作業。
                      image:
                        source: /src/assets/images/ccelect/factory/mold-machining.webp
                        alt: 石墨金型の加工
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 作業台の金型
                      description: 加工中の石墨金型と加工工具。
                      image:
                        source: /src/assets/images/ccelect/factory/molds-on-bench.webp
                        alt: 作業台の金型
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 溶接剤の充填
                      description: 溶接剤の充填作業の様子。
                      image:
                        source: /src/assets/images/ccelect/factory/weld-powder-filling.webp
                        alt: 溶接剤の充填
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
                eyebrowText: 沿革
                heading: 接地分野での歩み
                subtext: 主な沿革。認証と試験は正式文書を優先します。
                maxContentWidth: 2xl
                backgroundColor: surface-linear-gradient
                colorScheme: light
                paddingVertical: 4xl
                items:
                  - icon:
                      name: building-office-2
                      color: brand
                    date: '1979'
                    heading: 創業
                    text: 接地用テルミット溶接材料・機材の製造・販売から開始。
                  - icon:
                      name: check-badge
                      color: brand
                    date: '1981'
                    heading: 台電タイプ試験
                    text: 桃園にて台湾電力関係者立会いの type test を実施・合格。
                  - icon:
                      name: user-group
                      color: brand
                    date: '1987'
                    heading: ERICO 技術提携
                    text: 米国 ERICO と技術移転。設計コンサルティングと土壌抵抗測定を拡大。
                  - icon:
                      name: wrench-screwdriver
                      color: brand
                    date: '1990'
                    heading: 現場工事
                    text: 接地工事の現場施工および完工後測定サービスを開始。
                  - icon:
                      name: circle-stack
                      color: brand
                    date: '1993'
                    heading: 化学式接地極
                    text: Chemical Rod 工法を導入し、難条件の接地改善に対応。
                  - icon:
                      name: shield-check
                      color: brand
                    date: '1999'
                    heading: UL 試験
                    text: 溶接試料が UL 試験に合格。File E305374。
                  - icon:
                      name: document-check
                      color: brand
                    date: '2000'
                    heading: ISO 9002
                    text: ISO 9002 品質システム認証を取得。
                  - icon:
                      name: document-check
                      color: brand
                    date: '2003'
                    heading: ISO 9001
                    text: ISO 9001 へ移行。現行証書は認証セクションを参照。
              - _component: page-sections/features/business-scope
                eyebrowText: 営業項目
                heading: 4 つの事業領域
                subtext: 材料、施工、現場試験。
                items:
                  - id: weld
                    figure: '01'
                    title: テルミット溶接材料・金型
                    description: 銅導体を恒久的に接続するテルミット溶接剤と黒鉛金型の製造・販売。
                  - id: rod
                    figure: '02'
                    title: 電解式接地棒
                    description: 土壌条件が厳しい現場に、電解式接地棒の供給と施工を行います。
                  - id: lightning
                    figure: '03'
                    title: 避雷材料
                    description: 避雷針と関連部品の製造・販売。
                  - id: test
                    figure: '04'
                    title: 接地試験
                    description: 現場での接地抵抗および土壌抵抗率の測定。
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: 会社基本データ
                heading: 企業概要
                subtext: 会社データ。
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: 項目
                      hideText: false
                    - text: 内容
                      hideText: false
                  sections:
                    - sectionName: 概要
                      rows:
                        - cells:
                            - 創立年
                            - '1979'
                        - cells:
                            - 事業形態
                            - OEM Manufacturer、Exporter/Agent、Value Added Reseller
                        - cells:
                            - 主要商品
                            - 銅線テルミット材料、避雷針・組件、接地抵抗測定、設計コンサルティング
                        - cells:
                            - 本社所在国
                            - 台湾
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
                      - title: 主要取引先（抜粋）
                        contentSections:
                          - _component: building-blocks/core-elements/text
                            text: 台湾電力、中国鋼鉄、TSMC、UMC、台塑、台湾中油、台湾高速鉄道、台北・高雄 MRT、台湾鉄路、香港中華電力、香港国際空港、および米国の SRP、Southern Power、NASA、PG&E など。
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: 技術サポート
                heading: 工程段階に応じた支援
                subtext: 選定、測定、研修、供給。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 仕様・選定
                      description: 導体・接点・施工環境に応じた金型・溶接剤・接地部品の選定。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: magnifying-glass
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 測定・設計
                      description: 土壌条件、接地要件、検収基準の整理とコンサルティング。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: adjustments-horizontal
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 技術研修
                      description: 作業デモ、溶接品質判断、工法説明。
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: academic-cap
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 見積・調整
                      description: 仕様・数量・スケジュールと現場サービスの調整。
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
            title: 認証
            hashId: certifications
            contentSections:
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: 認証
                heading: 品質証書と関連規格
                subtext: ISO 9001:2015 は当社の品質マネジメント認証です。UL 467、IEEE 837、IEEE 80、IEEE 1100、NEC Article 250 は設計上の参照規格です。適用版は案件仕様で確認してください。
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: 認証 / 規格
                      hideText: false
                    - text: 授与日
                      hideText: false
                  sections:
                    - sectionName: ISO認証
                      rows:
                        - cells:
                            - ISO 9001:2015
                            - 証書記載（2026-11-25 まで、QR で確認）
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
                    alt: 集集電工業 ISO 9001:2015 品質マネジメントシステム証書
                    aspectRatio: landscape
                    rounded: true
                  - _component: building-blocks/core-elements/text
                    alignmentHorizontal: center
                    text: テルミット接続システムの設計・製造が対象です。証書の状態は QR コードで確認してください。
          - _component: building-blocks/wrappers/content-selector/content-selector-item
            title: 認証機関試験
            hashId: agency-tests
            contentSections:
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: 認証機関試験
                heading: 歴史的試験記録と写真
                subtext: 過去の試験写真。結論は当時の試験記録を優先します。
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 台電タイプ試験
                      description: 桃園にて台湾電力関係者立会いの type test を実施。
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-1.jpg
                        alt: 1981 年台電タイプ試験の歴史写真
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 台電タイプ試験（2）
                      description: 試験現場の記録写真。
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-2.jpg
                        alt: 1981 年台電タイプ試験の歴史写真
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL 溶接試験
                      description: 54 種類の接続部を大電流試験。UL File E305374。
                      image:
                        source: /src/assets/images/ccelect/testing/ul-1.jpg
                        alt: UL 溶接試験の歴史写真
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL 溶接試験（2）
                      description: 大電流試験の記録。
                      image:
                        source: /src/assets/images/ccelect/testing/ul-2.jpg
                        alt: UL 溶接試験の歴史写真
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 年大電流試験
                      description: AWG 4/0 ケーブルとボルト溶接試料の台架試験。
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-1.jpg
                        alt: 大電流試験の歴史写真
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: beaker
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 年大電流試験（2）
                      description: 試験台と試料の特写。
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-2.jpg
                        alt: 大電流試験の歴史写真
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
    eyebrowText: 営業部へ
    heading: 現場条件からご相談ください
    subtext: "[ee48dacc-ccelect.isandyzhang.workers.dev](https://ee48dacc-ccelect.isandyzhang.workers.dev/) · 台北市雲和街 2-2 号 · Tel 886-2-23632992 · cce@ccelect.com.tw"
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: お問い合わせ
        hideText: false
        link: /ja/contact/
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
