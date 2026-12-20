---
_schema: default
permalink:
title: About
description: CCElect, founded in 1979, manufactures exothermic grounding materials and molds, and provides measurement and design consulting.
keywords:
  - CCElect
  - company history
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
    eyebrowText: About CCElect
    heading: Grounding materials &amp; technology<br /><span class="highlight-text">since 1979</span>
    headingSize: 3xl
    subtext: Exothermic welding systems, grounding and lightning materials, field measurement, and design consulting.
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: View products
        hideText: false
        link: /en/products/
        iconName: arrow-right
        iconPosition: after
        variant: primary
        size: md
      - _component: building-blocks/core-elements/button
        text: Contact sales
        hideText: false
        link: /en/contact/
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
            title: Company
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
                    text: Company
                    alignmentHorizontal: center
                    size: sm
                  - _component: building-blocks/core-elements/heading
                    level: h2
                    size: lg
                    alignmentHorizontal: center
                    text: CCElect Industrial Co., Ltd.
                  - _component: building-blocks/core-elements/text
                    alignmentHorizontal: start
                    text: >-
                      CCElect Industrial Co., Ltd. was founded in 1979 and manufactures exothermic welding materials and graphite molds for grounding conductors. Products passed Taiwan Power Company type tests in 1981. A technology partnership with ERICO began in 1987, together with grounding design, soil-resistivity measurement, and field installation. Welding samples passed UL testing in 1999 (File E305374). The quality system has operated under ISO 9001 since 2003.
              - _component: page-sections/features/feature-grid
                id: factory-manufacturing
                eyebrowText: Manufacturing
                heading: Inside our workshop
                subtext: A closer look at graphite mold machining and weld powder filling at CCElect.
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Graphite mold machining
                      description: Graphite molds being machined in our workshop.
                      image:
                        source: /src/assets/images/ccelect/factory/mold-machining.webp
                        alt: Graphite mold machining
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Molds on the workbench
                      description: Graphite molds and machining tools on the workbench.
                      image:
                        source: /src/assets/images/ccelect/factory/molds-on-bench.webp
                        alt: Molds on the workbench
                        aspectRatio: landscape
                        rounded: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Weld powder filling
                      description: A view of the weld powder filling operation.
                      image:
                        source: /src/assets/images/ccelect/factory/weld-powder-filling.webp
                        alt: Weld powder filling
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
                eyebrowText: Company history
                heading: Milestones
                subtext: Key milestones. Certificates and test records govern formal claims.
                maxContentWidth: 2xl
                backgroundColor: surface-linear-gradient
                colorScheme: light
                paddingVertical: 4xl
                items:
                  - icon:
                      name: building-office-2
                      color: brand
                    date: '1979'
                    heading: Company founded
                    text: Began manufacturing and selling exothermic welding materials and equipment.
                  - icon:
                      name: check-badge
                      color: brand
                    date: '1981'
                    heading: Taipower type test
                    text: Products passed type tests in Taoyuan with Taiwan Power Company participation.
                  - icon:
                      name: user-group
                      color: brand
                    date: '1987'
                    heading: ERICO partnership
                    text: Technology transfer with ERICO; expanded design consulting and soil measurement.
                  - icon:
                      name: wrench-screwdriver
                      color: brand
                    date: '1990'
                    heading: Field engineering
                    text: Started on-site grounding work and post-completion measurement services.
                  - icon:
                      name: circle-stack
                      color: brand
                    date: '1993'
                    heading: Chemical grounding rods
                    text: Introduced chemical rod methods for difficult site improvements.
                  - icon:
                      name: shield-check
                      color: brand
                    date: '1999'
                    heading: UL sample testing
                    text: Welding samples passed UL testing. File E305374.
                  - icon:
                      name: document-check
                      color: brand
                    date: '2000'
                    heading: ISO 9002
                    text: Achieved ISO 9002 quality system certification.
                  - icon:
                      name: document-check
                      color: brand
                    date: '2003'
                    heading: ISO 9001
                    text: Transitioned to ISO 9001; current certificate listed under Certifications.
              - _component: page-sections/features/business-scope
                eyebrowText: Business scope
                heading: Four business areas
                subtext: Materials, installation, and field testing.
                items:
                  - id: weld
                    figure: '01'
                    title: Exothermic welding materials and molds
                    description: Manufacture and sale of exothermic welding materials and graphite molds for permanent copper joints.
                  - id: rod
                    figure: '02'
                    title: Electrolytic grounding rods
                    description: Supply and installation of electrolytic grounding rods where soil conditions are difficult.
                  - id: lightning
                    figure: '03'
                    title: Lightning protection
                    description: Manufacture and sale of air terminals and related lightning protection equipment.
                  - id: test
                    figure: '04'
                    title: Earthing tests
                    description: On-site earthing resistance and soil resistivity measurement.
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: Company profile
                heading: At a glance
                subtext: Company profile.
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: Item
                      hideText: false
                    - text: Details
                      hideText: false
                  sections:
                    - sectionName: Overview
                      rows:
                        - cells:
                            - Founded
                            - '1979'
                        - cells:
                            - Business type
                            - OEM Manufacturer, Exporter/Agent, Value Added Reseller
                        - cells:
                            - Main products
                            - Exothermic welding materials, lightning rods & components, earthing tests, design consulting
                        - cells:
                            - Headquarters
                            - Taiwan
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
                      - title: Selected customers
                        contentSections:
                          - _component: building-blocks/core-elements/text
                            text: Taiwan Power Company, China Steel, TSMC, UMC, Formosa Plastics, CPC Corporation, Taiwan High Speed Rail, Taipei and Kaohsiung MRT, Taiwan Railways, CLP Power Hong Kong, Hong Kong International Airport, and SRP, Southern Power, NASA, and PG&E in the United States.
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: Technical support
                heading: Support across project stages
                subtext: Selection, measurement, training, and supply.
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Specs & selection
                      description: Confirm molds, powder, and grounding components for conductor type and site conditions.
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: magnifying-glass
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Measurement & design
                      description: Soil conditions, grounding requirements, and acceptance criteria.
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: adjustments-horizontal
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Training
                      description: Demonstrations, weld quality assessment, and method guidance.
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: academic-cap
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: Quotes & coordination
                      description: Specs, quantities, schedules, and field service handoff.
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
            title: Certifications
            hashId: certifications
            contentSections:
              - _component: page-sections/info-blocks/table
                eyebrowIcon: {}
                eyebrowText: Certifications
                heading: Quality certificates & related standards
                subtext: ISO 9001:2015 is the company quality-management certification. UL 467, IEEE 837, IEEE 80, IEEE 1100, and NEC Article 250 are engineering reference standards. Confirm the applicable edition for each project.
                maxContentWidth: 2xl
                paddingVertical: 4xl
                colorScheme: light
                backgroundColor: base
                table:
                  headers:
                    - text: Certification / standard
                      hideText: false
                    - text: Issue date
                      hideText: false
                  sections:
                    - sectionName: ISO & standards
                      rows:
                        - cells:
                            - ISO 9001:2015
                            - Per certificate (valid to 2026-11-25; verify via QR)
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
                    alt: CCElect ISO 9001:2015 quality management certificate
                    aspectRatio: landscape
                    rounded: true
                  - _component: building-blocks/core-elements/text
                    alignmentHorizontal: center
                    text: Covers design and manufacture of exothermic connection systems. Verify status with the certificate QR code.
          - _component: building-blocks/wrappers/content-selector/content-selector-item
            title: Agency tests
            hashId: agency-tests
            contentSections:
              - _component: page-sections/features/feature-grid
                eyebrowIcon: {}
                eyebrowText: Agency tests
                heading: Historical test records & photos
                subtext: Historical test photographs. Conclusions follow the original test records.
                featureGrid:
                  features:
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 Taipower type test
                      description: Type test completed in Taoyuan with Taiwan Power Company participation.
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-1.jpg
                        alt: 1981 Taipower type test historical photo
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1981 Taipower type test (2)
                      description: Additional site documentation from the type test.
                      image:
                        source: /src/assets/images/ccelect/testing/taipower-2.jpg
                        alt: 1981 Taipower type test historical photo
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: bolt
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL weld sample test
                      description: 54 joint types subjected to high-current testing. UL File E305374.
                      image:
                        source: /src/assets/images/ccelect/testing/ul-1.jpg
                        alt: UL weld sample high-current test photo
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 1999 UL weld sample test (2)
                      description: High-current test documentation.
                      image:
                        source: /src/assets/images/ccelect/testing/ul-2.jpg
                        alt: UL weld sample high-current test photo
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: shield-check
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 high-current test
                      description: AWG 4/0 cable and bolt exothermic samples on test fixture.
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-1.jpg
                        alt: Exothermic joint high-current test photo
                        rounded: true
                      eyebrowIcon:
                        _component: building-blocks/core-elements/icon
                        name: beaker
                        size: 2xl
                        color: brand
                        background: true
                    - _component: page-sections/features/feature-grid/feature-item
                      title: 2000 high-current test (2)
                      description: Test fixture and sample close-up.
                      image:
                        source: /src/assets/images/ccelect/testing/high-current-2.jpg
                        alt: Exothermic joint high-current test photo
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
    eyebrowText: Contact sales
    heading: Start with your site requirements
    subtext: "[ee48dacc-ccelect.isandyzhang.workers.dev](https://ee48dacc-ccelect.isandyzhang.workers.dev/) · 2-2 Yunhe St., Taipei 106 · Tel 886-2-23632992 · cce@ccelect.com.tw"
    buttonSections:
      - _component: building-blocks/core-elements/button
        text: Contact us
        hideText: false
        link: /en/contact/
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
