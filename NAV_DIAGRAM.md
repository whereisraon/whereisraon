# 🧭 NAV_DIAGRAM — 라온(Raon) 포트폴리오 네비게이션 다이어그램

> **최종 갱신**: 2026-04-08  
> **관련 문서**: [DEV_PLAN.md](./DEV_PLAN.md)  
> **현재 상태**: 단일 페이지 (앵커 네비게이션)

---

## 1. 현재 네비게이션 전체 흐름

```mermaid
flowchart TD
    subgraph HEADER["🔝 Header (고정)"]
        LOGO["Raon 로고"]
        NAV_ABOUT["메뉴: 소개"]
        NAV_SKILLS["메뉴: 스킬"]
        NAV_PROJECTS["메뉴: 프로젝트"]
        NAV_CONTACT["메뉴: 문의"]
        MOBILE_MENU["☰ 모바일 메뉴 버튼"]
    end

    subgraph PAGE["📄 메인 페이지 (/)"]
        HERO["🦸 Hero 섹션"]
        ABOUT["👤 About 섹션 (#about)"]
        SKILLS["⚡ Skills 섹션 (#skills)"]
        PROJECTS["📂 Projects 섹션 (#projects)"]
        CTA["📧 CTA 섹션 (#contact)"]
        FOOTER["🔻 Footer"]
    end

    subgraph EXTERNAL["🌐 외부 링크"]
        INSTAGRAM["Instagram\nwhere_is_raon"]
        YOUTUBE["YouTube\n@whereisraon"]
        EMAIL["Email\nraon@example.com"]
    end

    %% Header → 페이지 내 이동
    LOGO -->|"클릭"| HERO
    NAV_ABOUT -->|"앵커 스크롤"| ABOUT
    NAV_SKILLS -->|"앵커 스크롤"| SKILLS
    NAV_PROJECTS -->|"앵커 스크롤"| PROJECTS
    NAV_CONTACT -->|"앵커 스크롤"| CTA

    %% 모바일 메뉴
    MOBILE_MENU -->|"Sheet 열기"| NAV_ABOUT
    MOBILE_MENU -->|"Sheet 열기"| NAV_SKILLS
    MOBILE_MENU -->|"Sheet 열기"| NAV_PROJECTS
    MOBILE_MENU -->|"Sheet 열기"| NAV_CONTACT

    %% Hero 섹션 내부 링크
    HERO -->|"'협업 문의하기' 버튼"| CTA
    HERO -->|"Instagram 아이콘"| INSTAGRAM
    HERO -->|"YouTube 아이콘"| YOUTUBE

    %% Hero 스크롤 표시
    HERO -->|"⬇️ 스크롤 표시"| ABOUT

    %% CTA 섹션
    CTA -->|"'이메일로 문의하기' 버튼"| EMAIL

    %% Footer 링크
    FOOTER -->|"Instagram 아이콘"| INSTAGRAM
    FOOTER -->|"YouTube 아이콘"| YOUTUBE
    FOOTER -->|"Email 아이콘"| EMAIL

    %% 스타일
    style HEADER fill:#1e293b,color:#FAFAFA,stroke:#38BDF8
    style PAGE fill:#09090B,color:#FAFAFA,stroke:#38BDF8
    style EXTERNAL fill:#0c1a25,color:#38BDF8,stroke:#38BDF8
    style HERO fill:#09090B,color:#38BDF8
    style CTA fill:#38BDF8,color:#09090B
```

---

## 2. 상세 링크 매핑 테이블

### 2-1. 내부 링크 (페이지 내 이동)

| 출발 위치 | 트리거 요소 | 이동 대상 | 이동 방식 |
|----------|-----------|----------|----------|
| Header | `Raon` 로고 클릭 | `/#` (페이지 최상단) | 앵커 스크롤 |
| Header | `소개` 메뉴 클릭 | `/#about` | 앵커 스크롤 |
| Header | `스킬` 메뉴 클릭 | `/#skills` | 앵커 스크롤 |
| Header | `프로젝트` 메뉴 클릭 | `/#projects` | 앵커 스크롤 |
| Header | `문의` 메뉴 클릭 | `/#contact` | 앵커 스크롤 |
| Header (모바일) | ☰ 햄버거 메뉴 | Sheet 패널 열기 → 동일 메뉴 | Sheet + 앵커 |
| Hero 섹션 | `협업 문의하기` 버튼 | `/#contact` (CTA 섹션) | 앵커 스크롤 |
| Hero 섹션 | `⬇️` 스크롤 표시 | About 섹션 방향 (시각적 힌트) | — |

### 2-2. 외부 링크 (새 탭 열기)

| 출발 위치 | 트리거 요소 | 이동 대상 | 속성 |
|----------|-----------|----------|------|
| Hero 섹션 | Instagram 아이콘 | `https://www.instagram.com/where_is_raon/` | `target="_blank"` |
| Hero 섹션 | YouTube 아이콘 | `https://www.youtube.com/@whereisraon` | `target="_blank"` |
| Footer | Instagram 아이콘 | `https://www.instagram.com/where_is_raon/` | `target="_blank"` |
| Footer | YouTube 아이콘 | `https://www.youtube.com/@whereisraon` | `target="_blank"` |
| Footer | Email 아이콘 | `mailto:raon@example.com` | 이메일 클라이언트 |
| CTA 섹션 | `이메일로 문의하기` 버튼 | `mailto:raon@example.com` | 이메일 클라이언트 |

### 2-3. 중복 링크 정리

동일한 링크가 여러 위치에서 반복 사용된다:

| 링크 | 사용 위치 | 비고 |
|------|----------|------|
| Instagram URL | Hero 소셜, Footer 소셜 | 2곳 — `SocialLinks` 컴포넌트로 통합 예정 |
| YouTube URL | Hero 소셜, Footer 소셜 | 2곳 — `SocialLinks` 컴포넌트로 통합 예정 |
| `mailto:raon@example.com` | CTA 버튼, Footer 아이콘, Footer 텍스트 | 3곳 — 모두 더미 값, 교체 필요 |

---

## 3. 섹션별 사용자 흐름

```mermaid
flowchart LR
    subgraph ENTRY["진입"]
        URL["URL 직접 입력\nor 검색 엔진"]
    end

    subgraph MAIN["메인 페이지"]
        direction TB
        H["Hero"] --> A["About"]
        A --> S["Skills"]
        S --> P["Projects"]
        P --> C["CTA / Contact"]
        C --> F["Footer"]
    end

    subgraph ACTIONS["사용자 액션"]
        SCROLL["📜 스크롤 탐색"]
        NAVIGATE["🧭 메뉴 클릭"]
        SOCIAL["🔗 SNS 방문"]
        CONTACT_ACT["📧 문의 시도"]
    end

    URL --> H
    H --> SCROLL
    H --> NAVIGATE
    NAVIGATE --> A
    NAVIGATE --> S
    NAVIGATE --> P
    NAVIGATE --> C
    H --> SOCIAL
    F --> SOCIAL
    C --> CONTACT_ACT

    style ENTRY fill:#1e293b,color:#FAFAFA
    style MAIN fill:#09090B,color:#FAFAFA
    style ACTIONS fill:#0c1a25,color:#38BDF8
```

---

## 4. 향후 네비게이션 확장 계획

```mermaid
flowchart TD
    subgraph CURRENT["현재 (단일 페이지)"]
        HOME["/ 메인 페이지"]
    end

    subgraph PHASE3["Phase 3 추가"]
        PROJECT_DETAIL["/projects/[id]\n프로젝트 상세"]
    end

    subgraph PHASE4["Phase 4 추가"]
        ADMIN["/admin\n관리자 대시보드"]
        ADMIN_PROJ["/admin/projects\n프로젝트 관리"]
        ADMIN_SKILL["/admin/skills\n스킬 관리"]
    end

    subgraph PHASE5["Phase 5 추가"]
        BLOG["/blog\n블로그 목록"]
        BLOG_POST["/blog/[slug]\n블로그 상세"]
    end

    HOME -->|"프로젝트 카드 클릭"| PROJECT_DETAIL
    HOME -->|"블로그 링크"| BLOG
    PROJECT_DETAIL -->|"뒤로가기"| HOME
    BLOG -->|"글 클릭"| BLOG_POST
    BLOG_POST -->|"뒤로가기"| BLOG

    ADMIN --> ADMIN_PROJ
    ADMIN --> ADMIN_SKILL

    HOME -.->|"관리자 로그인"| ADMIN

    style CURRENT fill:#09090B,color:#38BDF8,stroke:#38BDF8
    style PHASE3 fill:#1e293b,color:#FAFAFA,stroke:#0EA5E9
    style PHASE4 fill:#1e293b,color:#FAFAFA,stroke:#f59e0b
    style PHASE5 fill:#1e293b,color:#FAFAFA,stroke:#10b981
```

### 향후 추가될 네비게이션 요소

| Phase | 추가 요소 | 트리거 | 대상 |
|-------|----------|--------|------|
| Phase 3 | 프로젝트 카드 클릭 | Projects 섹션 카드 | `/projects/[id]` |
| Phase 3 | 문의 폼 제출 | Contact 섹션 폼 | `POST /api/contact` |
| Phase 4 | 관리자 접근 | 별도 URL or Footer 숨김 링크 | `/admin` |
| Phase 5 | 블로그 메뉴 | Header 메뉴 추가 | `/blog` |
| Phase 5 | 블로그 글 클릭 | 블로그 목록 카드 | `/blog/[slug]` |

---

## 5. 모바일 네비게이션 흐름

```mermaid
flowchart TD
    M_HEADER["모바일 Header"]
    M_BURGER["☰ 햄버거 버튼"]
    M_SHEET["Sheet 슬라이드 패널\n(오른쪽에서 열림)"]

    M_ITEM1["소개"]
    M_ITEM2["스킬"]
    M_ITEM3["프로젝트"]
    M_ITEM4["문의"]

    M_HEADER --> M_BURGER
    M_BURGER -->|"클릭"| M_SHEET
    M_SHEET --> M_ITEM1
    M_SHEET --> M_ITEM2
    M_SHEET --> M_ITEM3
    M_SHEET --> M_ITEM4

    M_ITEM1 -->|"클릭 → Sheet 닫힘 → 스크롤"| ABOUT_SECTION["#about"]
    M_ITEM2 -->|"클릭 → Sheet 닫힘 → 스크롤"| SKILLS_SECTION["#skills"]
    M_ITEM3 -->|"클릭 → Sheet 닫힘 → 스크롤"| PROJECTS_SECTION["#projects"]
    M_ITEM4 -->|"클릭 → Sheet 닫힘 → 스크롤"| CONTACT_SECTION["#contact"]

    style M_HEADER fill:#09090B,color:#FAFAFA,stroke:#38BDF8
    style M_SHEET fill:#09090B,color:#FAFAFA,stroke:#38BDF8
```

> **동작 방식**: 모바일에서 메뉴 항목 클릭 시 `setMobileMenuOpen(false)`로 Sheet가 닫히고, 해당 앵커로 자동 스크롤된다. (`scroll-smooth` 클래스가 `<html>`에 적용됨)
