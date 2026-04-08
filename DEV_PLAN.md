# 🗺️ DEV_PLAN — 라온(Raon) 포트폴리오 개발 계획서

> **최종 갱신**: 2026-04-08 (v2 — 기획 보완)  
> **프로젝트 상태**: v0.dev 초기 생성 완료 → 커스터마이징 및 기능 확장 단계  
> **관련 문서**: [DB_PLAN.md](./DB_PLAN.md)

---

## 1. 프로젝트 개요

### 1-1. 소개

**"라온(Raon)"** — 30개국을 여행한 로컬 트래블 크리에이터의 **개인 포트폴리오 웹사이트**.  
현재 v0.dev에서 생성한 단일 페이지(SPA 스타일) 포트폴리오로, 다크 모드 기반의 모던한 UI를 갖추고 있다.

### 1-2. 기술 스택

| 분류 | 기술 | 버전 |
|------|------|------|
| **프레임워크** | Next.js (App Router) | 16.2.0 |
| **언어** | TypeScript | 5.7.3 |
| **UI 라이브러리** | React | 19.x |
| **스타일링** | Tailwind CSS v4 + PostCSS | 4.2.0 |
| **컴포넌트 시스템** | shadcn/ui (new-york 스타일) | — |
| **아이콘** | Lucide React | 0.564.0 |
| **차트** | Recharts | 2.15.0 |
| **테마** | next-themes | 0.4.6 |
| **폼** | React Hook Form + Zod | 7.x / 3.x |
| **패키지 매니저** | pnpm | — |
| **애널리틱스** | Vercel Analytics | 1.6.1 |

### 1-3. 현재 폴더 구조 (상세)

```
📦 프로젝트 루트/
│
│── 📂 app/                          # ── Next.js App Router (페이지 & 레이아웃) ──
│   ├── globals.css                  # 글로벌 CSS — Tailwind v4 설정, CSS 변수(라이트/다크), 테마 토큰
│   ├── layout.tsx                   # 루트 레이아웃 — <html> 구성, 메타데이터, 폰트(Geist), Vercel Analytics
│   └── page.tsx                     # 메인 페이지 — 포트폴리오 전체 (7개 섹션 + 3개 데이터 상수, ~563줄)
│
├── 📂 components/                   # ── 컴포넌트 ──
│   ├── theme-provider.tsx           # next-themes의 ThemeProvider 래핑 컴포넌트 (다크/라이트 모드 전환용)
│   └── 📂 ui/                      # shadcn/ui 컴포넌트 라이브러리 (57개 파일)
│       ├── button.tsx               #   범용 버튼 (variant: default/destructive/outline/secondary/ghost/link)
│       ├── card.tsx                 #   카드 레이아웃 (Card, CardHeader, CardContent, CardFooter 등)
│       ├── badge.tsx                #   뱃지/태그 (variant: default/secondary/destructive/outline)
│       ├── sheet.tsx                #   슬라이드 오버레이 패널 (모바일 메뉴에 사용)
│       ├── dialog.tsx               #   모달 다이얼로그
│       ├── form.tsx                 #   React Hook Form 통합 폼 컴포넌트
│       ├── input.tsx                #   텍스트 입력 필드
│       ├── textarea.tsx             #   멀티라인 텍스트 입력
│       ├── select.tsx               #   드롭다운 선택
│       ├── table.tsx                #   데이터 테이블
│       ├── tabs.tsx                 #   탭 네비게이션
│       ├── toast.tsx / toaster.tsx   #   토스트 알림 시스템
│       ├── chart.tsx                #   Recharts 기반 차트 래퍼
│       ├── sidebar.tsx              #   사이드바 네비게이션 (관리자 페이지 활용 가능)
│       ├── skeleton.tsx             #   로딩 스켈레톤 UI
│       ├── spinner.tsx              #   로딩 스피너
│       ├── empty.tsx                #   빈 상태 표시
│       ├── pagination.tsx           #   페이지네이션
│       └── ... (그 외 40+ 컴포넌트)  #   accordion, avatar, calendar, carousel, tooltip 등
│
├── 📂 hooks/                        # ── 커스텀 React 훅 ──
│   ├── use-mobile.ts                # 뷰포트 768px 기준 모바일 감지 (matchMedia API)
│   └── use-toast.ts                 # Toast 알림 상태 관리 (추가/업데이트/삭제, reducer 패턴)
│
├── 📂 lib/                          # ── 유틸리티 & 헬퍼 ──
│   └── utils.ts                     # cn() — clsx + tailwind-merge 조합 클래스명 병합 헬퍼
│
├── 📂 public/                       # ── 정적 자원 (빌드 시 그대로 서빙) ──
│   ├── icon.svg                     # SVG 파비콘 (컬러 스킴 반응형)
│   ├── icon-light-32x32.png         # 라이트 모드 파비콘
│   ├── icon-dark-32x32.png          # 다크 모드 파비콘
│   ├── apple-icon.png               # Apple 터치 아이콘 (iOS 홈 화면)
│   ├── placeholder-logo.{png,svg}   # 로고 플레이스홀더
│   ├── placeholder-user.jpg         # 사용자 프로필 플레이스홀더
│   ├── placeholder.{jpg,svg}        # 범용 이미지 플레이스홀더
│   └── (향후 실제 이미지 추가 예정)
│
├── 📂 styles/                       # ── 추가 스타일 ──
│   └── globals.css                  # ⚠️ app/globals.css와 동일 내용 — 중복 제거 대상
│
│── ── 설정 파일 ──────────────────────────────────────────────────────
├── components.json                  # shadcn/ui 설정 (스타일: new-york, RSC 지원, 아이콘: lucide)
├── next.config.mjs                  # Next.js 설정 (TS 에러 무시, 이미지 비최적화 — 정비 필요)
├── postcss.config.mjs               # PostCSS 플러그인 (@tailwindcss/postcss)
├── tsconfig.json                    # TypeScript 설정 (경로 별명: @/* → ./*, target: ES6)
├── package.json                     # 의존성 & npm 스크립트 (dev/build/start/lint)
├── pnpm-lock.yaml                   # pnpm 잠금 파일
└── .gitignore                       # Git 무시 패턴
```

### 1-4. 권장 폴더 구조 (리팩터링 목표)

> Phase 1에서 아래 구조로 개선 예정. DB 연결(Phase 2) 이후 `types/`, `services/` 등이 추가된다.

```
📦 프로젝트 루트/
├── 📂 app/                          # Next.js App Router — 페이지 & API
│   ├── layout.tsx                   # 루트 레이아웃
│   ├── page.tsx                     # 메인 포트폴리오 페이지 (섹션 조합만 담당)
│   ├── globals.css                  # 글로벌 스타일 (유일본)
│   ├── loading.tsx                  # 전역 로딩 UI
│   ├── error.tsx                    # 전역 에러 UI
│   ├── not-found.tsx                # 404 페이지
│   ├── 📂 projects/
│   │   └── 📂 [id]/
│   │       └── page.tsx             # 프로젝트 상세 페이지
│   ├── 📂 blog/                    # (Phase 5) 블로그
│   │   ├── page.tsx
│   │   └── 📂 [slug]/
│   │       └── page.tsx
│   ├── 📂 admin/                   # (Phase 4) 관리자
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── 📂 api/                     # (Phase 2) API 라우트
│       ├── 📂 projects/
│       ├── 📂 skills/
│       ├── 📂 profile/
│       └── 📂 contact/
│
├── 📂 components/
│   ├── 📂 sections/                # 페이지 섹션 컴포넌트
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── CTASection.tsx
│   │   └── Footer.tsx
│   ├── 📂 common/                  # 공통/재사용 컴포넌트
│   │   ├── AnimatedSection.tsx
│   │   ├── SocialLinks.tsx
│   │   └── StatCard.tsx
│   ├── 📂 forms/                   # 폼 관련 컴포넌트
│   │   └── ContactForm.tsx
│   ├── theme-provider.tsx
│   └── 📂 ui/                     # shadcn/ui (변경 없음)
│
├── 📂 data/                        # 정적 데이터 & 상수 (Phase 2 전까지 사용)
│   ├── navigation.ts               # navItems
│   ├── skills.ts                    # skills[]
│   ├── projects.ts                  # projects[]
│   └── profile.ts                   # 프로필 정보, 소셜 링크, 통계
│
├── 📂 types/                       # (Phase 2) TypeScript 타입 정의
│   ├── project.ts
│   ├── skill.ts
│   └── profile.ts
│
├── 📂 services/                    # (Phase 2) 데이터 페칭 레이어
│   ├── projects.ts
│   ├── skills.ts
│   └── profile.ts
│
├── 📂 hooks/                       # 커스텀 훅
├── 📂 lib/                         # 유틸리티
│   ├── utils.ts
│   ├── db.ts                       # (Phase 2) DB 연결 인스턴스
│   └── validations.ts              # (Phase 3) Zod 스키마
└── 📂 public/                      # 정적 자원
```

---

## 2. 현재 완성된 항목 (v0.dev 생성물)

### ✅ 완성 항목

| # | 항목 | 상태 | 비고 |
|---|------|------|------|
| 1 | **Header / 네비게이션** | ✅ 완성 | 반응형 (데스크톱: 인라인 / 모바일: Sheet 슬라이드) |
| 2 | **Hero 섹션** | ✅ 완성 | 프로필 이미지 + 소개 텍스트 + 소셜 링크 + 글로우 애니메이션 |
| 3 | **About 섹션** | ✅ 완성 | 경력 요약, 철학, 해시태그 뱃지, 통계 카드 (30+ 국가 / 1.7만 구독자 / 100+ 콘텐츠) |
| 4 | **Skills 섹션** | ✅ 완성 | 3개 스킬 카드 (콘텐츠 제작 / 액티비티 특화 / 비즈니스) |
| 5 | **Projects 섹션** | ✅ 완성 | 3개 프로젝트 카드 (Grab 협업 / 크루 결성 / 로컬 시리즈) |
| 6 | **CTA (Contact) 섹션** | ✅ 완성 | 협업 문의 CTA 영역 |
| 7 | **Footer** | ✅ 완성 | 소셜 링크 + 저작권 |
| 8 | **스크롤 애니메이션** | ✅ 완성 | IntersectionObserver 기반 AnimatedSection 컴포넌트 |
| 9 | **반응형 레이아웃** | ✅ 완성 | 모바일 / 태블릿 / 데스크톱 대응 |
| 10 | **다크 모드 UI** | ✅ 완성 | 기본 다크 모드 고정 (클래스: `dark`) |
| 11 | **SEO 메타데이터** | ✅ 완성 | title, description, 파비콘, apple-icon |
| 12 | **shadcn/ui 컴포넌트** | ✅ 설치 완료 | 57개 UI 컴포넌트 준비 (일부만 사용 중) |

### ⚠️ 더미/플레이스홀더 항목

코드 내 `[더미]` 주석으로 표시된 수정 필요 항목:

| 위치 | 내용 | 파일:라인 |
|------|------|-----------|
| Hero 프로필 이미지 | Unsplash 더미 이미지 사용 중 → 실제 사진 교체 필요 | `page.tsx:268-270` |
| CTA 이메일 | `raon@example.com` → 실제 이메일 교체 필요 | `page.tsx:487-488` |
| Footer 이메일 | `raon@example.com` → 실제 이메일 교체 필요 | `page.tsx:506-507` |
| Footer mailto | `raon@example.com` → 실제 이메일 교체 필요 | `page.tsx:529-531` |
| 프로젝트 이미지 | Unsplash 외부 URL → 자체 이미지 교체 권장 | `page.tsx:62-77` |

---

## 3. 페이지 / 컴포넌트 목록과 역할

### 3-1. 페이지 구조

현재 **단일 페이지** 구조 (`app/page.tsx`). 앵커 링크(#about, #skills 등)로 섹션 간 이동.

```
RaonPortfolio (메인)
├── Header              — 고정 네비게이션 바
├── HeroSection         — 첫 화면 소개
├── AboutSection        — 자기소개 & 통계
├── SkillsSection       — 스킬/강점 카드
├── ProjectsSection     — 프로젝트 쇼케이스
├── CTASection          — 협업 문의 CTA
└── Footer              — 하단 푸터
```

### 3-2. 커스텀 컴포넌트 (page.tsx 내부 정의)

| 컴포넌트 | 역할 | 사용 UI 컴포넌트 |
|----------|------|-----------------|
| `AnimatedSection` | 스크롤 진입 시 fade-in + slide-up 애니메이션 래퍼 | — |
| `Header` | 고정 헤더, 스크롤 시 배경 블러 효과, 반응형 네비게이션 | `Button`, `Sheet` |
| `HeroSection` | 첫 화면 히어로, 프로필 + 소개 + 소셜 + 글로우 이펙트 | `Button` |
| `AboutSection` | 자기소개, 경력, 해시태그, 통계 카드 | `Badge` |
| `SkillsSection` | 3가지 스킬/강점 카드 그리드 | `Card`, `CardContent` |
| `ProjectsSection` | 3개 프로젝트 쇼케이스 카드 그리드 | `Card`, `CardContent` |
| `CTASection` | 협업 문의 CTA | `Button` |
| `Footer` | 하단 푸터, 소셜 링크, 저작권 | — |

### 3-3. shadcn/ui 컴포넌트 사용 현황

| 상태 | 컴포넌트 |
|------|---------|
| **사용 중** | `Button`, `Card`, `CardContent`, `Badge`, `Sheet`, `SheetContent`, `SheetTrigger`, `SheetTitle` |
| **설치만 완료** | `Accordion`, `AlertDialog`, `Avatar`, `Calendar`, `Carousel`, `Chart`, `Checkbox`, `Command`, `Dialog`, `Drawer`, `DropdownMenu`, `Form`, `Input`, `Label`, `Menubar`, `NavigationMenu`, `Pagination`, `Popover`, `Progress`, `RadioGroup`, `ScrollArea`, `Select`, `Separator`, `Sidebar`, `Skeleton`, `Slider`, `Sonner`, `Switch`, `Table`, `Tabs`, `Textarea`, `Toast`, `Toaster`, `Toggle`, `Tooltip` 외 다수 |

---

## 3-A. 라우팅 구조

### 현재 라우팅

현재는 **단일 페이지** 구조로, 앵커 링크를 통한 페이지 내 이동만 존재한다.

| 경로 | 유형 | 설명 |
|------|------|------|
| `/` | 정적 페이지 | 메인 포트폴리오 (7개 섹션) |
| `/#about` | 앵커 | About 섹션으로 스크롤 |
| `/#skills` | 앵커 | Skills 섹션으로 스크롤 |
| `/#projects` | 앵커 | Projects 섹션으로 스크롤 |
| `/#contact` | 앵커 | Contact 섹션으로 스크롤 |

### 향후 라우팅 계획

| 경로 | Phase | 유형 | 설명 |
|------|-------|------|------|
| `/` | — | 정적 | 메인 포트폴리오 |
| `/projects/[id]` | Phase 3 | 동적 | 프로젝트 상세 페이지 |
| `/blog` | Phase 5 | 정적 | 블로그 목록 |
| `/blog/[slug]` | Phase 5 | 동적 | 블로그 글 상세 |
| `/admin` | Phase 4 | 보호 | 관리자 대시보드 |
| `/admin/projects` | Phase 4 | 보호 | 프로젝트 관리 (CRUD) |
| `/admin/skills` | Phase 4 | 보호 | 스킬 관리 (CRUD) |
| `/api/projects` | Phase 2 | API | 프로젝트 데이터 API |
| `/api/skills` | Phase 2 | API | 스킬 데이터 API |
| `/api/profile` | Phase 2 | API | 프로필 데이터 API |
| `/api/contact` | Phase 3 | API | 문의 폼 제출 API |

```
사용자 흐름:

  [메인 페이지 /] ─── 앵커 스크롤 ──→ [#about] [#skills] [#projects] [#contact]
        │
        ├── 프로젝트 카드 클릭 ──→ [/projects/123]  (Phase 3)
        ├── 블로그 링크 ──→ [/blog] ──→ [/blog/egypt-local-food]  (Phase 5)
        └── 문의 폼 제출 ──→ [POST /api/contact]  (Phase 3)
```

---

## 3-B. 공통 컴포넌트 목록

### 레이아웃 컴포넌트

| 컴포넌트 | 파일 | 역할 | 사용 위치 |
|----------|------|------|----------|
| `Header` | `page.tsx` → 분리 예정 | 고정 상단 네비게이션, 스크롤 시 배경 블러, 반응형 모바일 메뉴 | 모든 페이지 |
| `Footer` | `page.tsx` → 분리 예정 | 하단 소셜 링크 + 저작권 정보 | 모든 페이지 |
| `RootLayout` | `app/layout.tsx` | HTML 구조, 메타데이터, 폰트, 다크모드 클래스 | 전역 |

### 유틸/기능 컴포넌트

| 컴포넌트 | 파일 | 역할 | 사용 위치 |
|----------|------|------|----------|
| `AnimatedSection` | `page.tsx` → 분리 예정 | IntersectionObserver 기반 스크롤 진입 애니메이션 래퍼 | 모든 섹션 |
| `ThemeProvider` | `components/theme-provider.tsx` | next-themes 래핑, 다크/라이트 모드 전환 지원 | `layout.tsx` (현재 미사용) |

### shadcn/ui 공통 컴포넌트 (현재 사용 중인 것만)

| 컴포넌트 | 역할 | 사용 위치 |
|----------|------|----------|
| `Button` | 범용 버튼 (6가지 variant, 4가지 size) | Header CTA, Hero CTA, Contact CTA |
| `Card` / `CardContent` | 카드 레이아웃 래퍼 | Skills 카드, Projects 카드 |
| `Badge` | 텍스트 태그/라벨 | About 해시태그 |
| `Sheet` / `SheetContent` | 슬라이드 오버레이 패널 | 모바일 네비게이션 메뉴 |

### 향후 추가 예정 공통 컴포넌트

| 컴포넌트 | Phase | 역할 |
|----------|-------|------|
| `SocialLinks` | 1 | Instagram, YouTube, Mail 링크 묶음 (Hero + Footer에서 재사용) |
| `StatCard` | 1 | 통계 수치 카드 (About 섹션 분리) |
| `ContactForm` | 3 | 문의 폼 (React Hook Form + Zod) |
| `ProjectCard` | 3 | 프로젝트 카드 (클릭 → 상세 페이지 이동) |
| `LoadingSpinner` | 2 | 데이터 로딩 시 표시 (shadcn/ui의 spinner.tsx 활용) |
| `ErrorBoundary` | 2 | 에러 발생 시 폴백 UI |

---

## 3-C. 환경 변수 설정 (.env)

### 현재 상태

현재 `.env` 파일이 **존재하지 않는다**. 모든 설정이 하드코딩 상태.

### 향후 필요한 환경 변수

```bash
# ── .env.local (로컬 개발용, Git에 포함하지 않음) ──

# 사이트 기본 정보
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME="라온 (Raon)"

# 데이터베이스 (Phase 2)
DATABASE_URL="postgresql://user:password@localhost:5432/raon_portfolio"

# 이메일 발송 (Phase 3) — Resend 또는 Nodemailer
RESEND_API_KEY="re_xxxxxxxxxxxx"
CONTACT_EMAIL="실제이메일@example.com"

# 인증 (Phase 4) — NextAuth.js
NEXTAUTH_SECRET="랜덤시크릿"
NEXTAUTH_URL=http://localhost:3000

# 이미지 업로드 (Phase 4)
CLOUDINARY_CLOUD_NAME="xxxxx"
CLOUDINARY_API_KEY="xxxxx"
CLOUDINARY_API_SECRET="xxxxx"

# YouTube (Phase 5)
YOUTUBE_API_KEY="AIzaxxxxxxxxxxxx"
YOUTUBE_CHANNEL_ID="UCxxxxxxxxxxxx"

# Vercel Analytics (이미 설치됨 — 자동 주입)
# VERCEL_ANALYTICS_ID= (Vercel 배포 시 자동)
```

> **규칙**: `NEXT_PUBLIC_` 접두사가 붙은 변수만 클라이언트에 노출된다. DB 키, API 시크릿 등은 절대 `NEXT_PUBLIC_`을 붙이지 않는다.

### .env 파일 구성 계획

| 파일 | 용도 | Git 포함 |
|------|------|----------|
| `.env.local` | 로컬 개발 환경 | ❌ (`.gitignore`에 포함) |
| `.env.example` | 환경 변수 템플릿 (값 없이 키만) | ✅ |
| `.env.production` | 프로덕션 설정 (Vercel 환경변수로 대체 가능) | ❌ |

---

## 3-D. 에러 처리 / 로딩 상태 기획

### 현재 상태

- **에러 처리**: 없음 (정적 데이터라 에러 발생 경로 자체가 없음)
- **로딩 상태**: 없음 (SSR/정적 렌더링이라 로딩이 발생하지 않음)
- **404 페이지**: Next.js 기본 404 사용 중

### 향후 구현 계획

#### 1) Next.js 특수 파일 (Phase 1~2에서 추가)

| 파일 | 역할 | 구현 시기 |
|------|------|----------|
| `app/loading.tsx` | 페이지 전환 시 전역 로딩 UI (Skeleton 또는 Spinner) | Phase 1 |
| `app/error.tsx` | 전역 에러 바운더리 ("문제가 발생했습니다" + 재시도 버튼) | Phase 1 |
| `app/not-found.tsx` | 커스텀 404 페이지 (브랜딩 반영, 홈으로 돌아가기 버튼) | Phase 1 |
| `app/projects/[id]/loading.tsx` | 프로젝트 상세 로딩 | Phase 3 |
| `app/projects/[id]/error.tsx` | 프로젝트 상세 에러 | Phase 3 |

#### 2) 데이터 페칭 에러 처리 패턴 (Phase 2~)

```
데이터 요청 → 성공? → 렌더링
                 │
                 └→ 실패? → 에러 타입 분기
                              ├── 네트워크 에러 → "연결을 확인해주세요" + 재시도
                              ├── 404 에러 → "데이터를 찾을 수 없습니다"
                              ├── 500 에러 → "서버 오류가 발생했습니다"
                              └── 타임아웃 → "요청 시간이 초과되었습니다" + 재시도
```

#### 3) UI 상태 정리

| 상태 | 표시 방법 | shadcn/ui 활용 |
|------|----------|----------------|
| **로딩** | 스켈레톤 UI (카드 형태 유지) | `skeleton.tsx` |
| **스피너** | 버튼 내부 또는 전체 화면 스피너 | `spinner.tsx` |
| **빈 상태** | "아직 등록된 항목이 없습니다" + 아이콘 | `empty.tsx` |
| **에러** | 에러 메시지 + 재시도 버튼 | `alert.tsx` + `button.tsx` |
| **성공** | 토스트 알림 | `toast.tsx` / `sonner.tsx` |

---

## 3-E. SEO 및 메타 태그 기획

### 현재 구현 상태

`app/layout.tsx`에 기본 메타데이터가 설정되어 있다:

| 항목 | 현재 값 | 상태 |
|------|---------|------|
| `title` | `라온 (Raon) \| 로컬 트래블 크리에이터` | ✅ 설정됨 |
| `description` | `함께 여행해요! 30개국을 누비며...`(92자) | ✅ 설정됨 |
| `generator` | `v0.app` | ⚠️ 제거 또는 변경 권장 |
| `icons` | 파비콘 (라이트/다크/SVG/Apple) | ✅ 잘 구성됨 |
| `viewport.themeColor` | `#09090B` | ✅ 설정됨 |
| `lang` | `ko` | ✅ 설정됨 |
| Open Graph | — | ❌ 미설정 |
| Twitter Card | — | ❌ 미설정 |
| `robots` | — | ❌ 미설정 (기본값 사용) |
| `sitemap.xml` | — | ❌ 미생성 |
| 구조화 데이터 (JSON-LD) | — | ❌ 미설정 |

### 향후 SEO 개선 계획

#### 1) Open Graph & Twitter Card (Phase 1)

```typescript
// app/layout.tsx 에 추가 예정
export const metadata: Metadata = {
  // ... 기존 항목 유지
  openGraph: {
    title: '라온 (Raon) | 로컬 트래블 크리에이터',
    description: '함께 여행해요! 30개국을 누비며 진짜 현지의 삶을 기록합니다.',
    url: 'https://raon-portfolio.com',
    siteName: '라온 포트폴리오',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '라온 (Raon) | 로컬 트래블 크리에이터',
    description: '30개국을 누비며 진짜 현지의 삶을 기록하는 여행 크리에이터',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}
```

#### 2) 동적 페이지별 메타데이터 (Phase 3)

프로젝트 상세, 블로그 글 등은 `generateMetadata()` 함수를 사용해 동적 메타데이터를 생성한다.

```typescript
// app/projects/[id]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const project = await getProject(params.id);
  return {
    title: `${project.title} | 라온 포트폴리오`,
    description: project.description,
    openGraph: { images: [project.image] },
  };
}
```

#### 3) 사이트맵 & robots.txt (Phase 1)

| 파일 | 역할 |
|------|------|
| `app/sitemap.ts` | 동적 사이트맵 생성 (Next.js 내장 기능) |
| `app/robots.ts` | robots.txt 자동 생성 |

#### 4) 구조화 데이터 — JSON-LD (Phase 3)

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "라온 (Raon)",
  "jobTitle": "로컬 트래블 크리에이터",
  "url": "https://raon-portfolio.com",
  "sameAs": [
    "https://www.instagram.com/where_is_raon/",
    "https://www.youtube.com/@whereisraon"
  ]
}
```

#### 5) SEO 체크리스트

- [ ] Open Graph 이미지 제작 (1200×630px)
- [ ] `generator: 'v0.app'` → 제거
- [ ] `sitemap.ts` 생성
- [ ] `robots.ts` 생성
- [ ] 각 섹션에 시맨틱 HTML (`<article>`, `<section>`, `<nav>`) 점검
- [ ] `<h1>` 태그 단일 사용 확인 (현재: Hero에 1개 — ✅)
- [ ] 이미지 `alt` 텍스트 점검 (현재: 기본 설정됨)
- [ ] 페이지 로드 속도 최적화 (Lighthouse 90+ 목표)

---

## 4. 데이터 흐름

### 4-1. 현재 상태: 정적 데이터

```
[정적 상수 (page.tsx 내부)] → [React 컴포넌트] → [렌더링]
```

현재 모든 데이터가 `page.tsx` 파일 상단에 **JavaScript 상수**로 하드코딩되어 있다:

| 데이터 | 변수명 | 내용 |
|--------|--------|------|
| 네비게이션 | `navItems` | 4개 메뉴 항목 (소개, 스킬, 프로젝트, 문의) |
| 스킬 | `skills` | 3개 스킬 객체 (아이콘, 제목, 설명, 태그) |
| 프로젝트 | `projects` | 3개 프로젝트 객체 (제목, 설명, 이미지 URL) |
| 소셜/연락처 | 인라인 | Instagram, YouTube URL 및 이메일 |
| 통계 | 인라인 | 방문 국가, 구독자, 콘텐츠 수 |

### 4-2. 향후 계획: DB 연결

```
[Database] → [API Routes / Server Actions (Next.js)] → [React 컴포넌트] → [렌더링]
```

> **📌 DB 연결 상세 설계는 별도 `DB_PLAN.md`에서 다룰 예정**

---

## 5. 앞으로 개발할 항목

### 5-1. 수정/개선 필요 항목

| # | 항목 | 우선순위 | 설명 |
|---|------|----------|------|
| 1 | 더미 데이터 교체 | 🔴 높음 | 프로필 사진, 이메일 주소, 프로젝트 이미지를 실제 자료로 교체 |
| 2 | `styles/globals.css` 중복 제거 | 🟡 중간 | `app/globals.css`와 동일 내용 → 하나로 통합 |
| 3 | 컴포넌트 분리 | 🟡 중간 | `page.tsx` (563줄)에 모든 컴포넌트가 집중 → 개별 파일로 분리 |
| 4 | 이미지 최적화 | 🟡 중간 | 외부 Unsplash URL → `next/image` + 로컬 이미지 전환 |
| 5 | `next.config.mjs` 정비 | 🟢 낮음 | `ignoreBuildErrors: true` 제거, `unoptimized: true` 재검토 |
| 6 | 접근성(a11y) 강화 | 🟢 낮음 | ARIA 속성, 키보드 네비게이션, 색상 대비 점검 |

### 5-2. 추가 기능 개발

| # | 기능 | 우선순위 | 설명 |
|---|------|----------|------|
| 1 | **문의 폼 (Contact Form)** | 🔴 높음 | mailto 링크 → 실제 문의 폼 (React Hook Form + Zod 활용) |
| 2 | **DB 연결** | 🔴 높음 | 정적 데이터 → DB 기반 동적 데이터 전환 (상세: `DB_PLAN.md`) |
| 3 | **프로젝트 상세 페이지** | 🟡 중간 | 카드 클릭 시 상세 보기 (동적 라우팅 `/projects/[id]`) |
| 4 | **블로그 / 여행기 섹션** | 🟡 중간 | 여행 콘텐츠를 글로 올릴 수 있는 블로그 기능 |
| 5 | **관리자 페이지 (Admin)** | 🟡 중간 | 프로젝트, 스킬, 프로필 등을 웹에서 관리 (CRUD) |
| 6 | **YouTube 연동** | 🟢 낮음 | YouTube API로 최신 영상을 자동으로 포트폴리오에 표시 |
| 7 | **다국어 지원 (i18n)** | 🟢 낮음 | 한/영 전환 기능 (해외 협업 대응) |
| 8 | **라이트/다크 모드 전환** | 🟢 낮음 | 현재 다크 모드 고정 → 사용자 선택 토글 추가 (theme-provider 활용) |
| 9 | **방문자 통계 대시보드** | 🟢 낮음 | Vercel Analytics 확장 또는 자체 대시보드 |

---

## 6. 개발 우선순위 (단계별 로드맵)

### ⚠️ 개발 규칙

> **절대 원칙: 한 번에 전체 개발 금지**

1. 아래 STEP 순서대로 **하나씩** 진행한다
2. 각 STEP 완료 후 **반드시 보고**하고 승인을 기다린다
3. 사용자가 **"다음 진행해"** 라고 할 때까지 다음 STEP으로 넘어가지 않는다

### 📋 완료 보고 형식 (매 STEP 필수)

```
✅ [STEP N] 완료 보고
- 작업 내용: (이번 단계에서 한 일)
- 변경된 파일: (수정/추가된 파일 목록)
- 확인 포인트: (사용자가 체크해볼 부분)
- 다음 단계 예고: (다음에 할 작업)
→ 확인 후 "다음 진행해"라고 말씀해주세요.
```

---

### 🏁 Phase 0 — 프로젝트 초기 셋업 (Day 1)

> 프로젝트를 "실행 가능한" 상태로 만들기

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 1** | `pnpm install` 의존성 설치 & 로컬 개발 서버 실행 확인 | `[✅]` |
| **STEP 2** | `styles/globals.css` 중복 파일 제거 & 정리 | `[ ]` |
| **STEP 3** | `next.config.mjs` 정비 (`ignoreBuildErrors` 제거 → 타입 에러 수정) | `[ ]` |
| **STEP 4** | 더미 데이터 교체 (이메일 `raon@example.com` → 플레이스홀더 정리) | `[ ]` |

---

### 🔧 Phase 1 — 코드 구조 개선 (Week 1)

> 유지보수성과 확장성 확보

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 5** | `AnimatedSection` 공통 컴포넌트 분리 → `components/common/AnimatedSection.tsx` | `[ ]` |
| **STEP 6** | `Header` 컴포넌트 분리 → `components/sections/Header.tsx` | `[ ]` |
| **STEP 7** | `Footer` 컴포넌트 분리 → `components/sections/Footer.tsx` | `[ ]` |
| **STEP 8** | `HeroSection` 분리 → `components/sections/HeroSection.tsx` | `[ ]` |
| **STEP 9** | `AboutSection` 분리 → `components/sections/AboutSection.tsx` | `[ ]` |
| **STEP 10** | `SkillsSection` 분리 → `components/sections/SkillsSection.tsx` | `[ ]` |
| **STEP 11** | `ProjectsSection` 분리 → `components/sections/ProjectsSection.tsx` | `[ ]` |
| **STEP 12** | `CTASection` 분리 → `components/sections/CTASection.tsx` | `[ ]` |
| **STEP 13** | 정적 데이터를 `data/` 폴더로 분리 (`navigation.ts`, `skills.ts`, `projects.ts`, `profile.ts`) | `[ ]` |
| **STEP 14** | `page.tsx` 정리 — 분리된 컴포넌트 import로 교체, 빌드 확인 | `[ ]` |
| **STEP 15** | SEO 기본 개선 — `generator` 제거, Open Graph 추가, `sitemap.ts` & `robots.ts` 생성 | `[ ]` |
| **STEP 16** | `loading.tsx`, `error.tsx`, `not-found.tsx` 특수 페이지 추가 | `[ ]` |

---

### 🗄️ Phase 2 — DB 연결 (Week 2-3)

> 정적 사이트 → 동적 데이터 기반 사이트  
> 상세 설계: [DB_PLAN.md](./DB_PLAN.md)

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 17** | Prisma 설치 & 초기화, `.env.local` 설정, DB 호스팅 연결 | `[ ]` |
| **STEP 18** | Prisma 스키마 작성 (`Profile`, `Project`, `Skill`, `Contact`) & 마이그레이션 | `[ ]` |
| **STEP 19** | `lib/db.ts` 싱글턴 인스턴스 설정 & Prisma Client 생성 확인 | `[ ]` |
| **STEP 20** | 시드 데이터 작성 (`prisma/seed.ts`) — 현재 하드코딩 데이터를 DB 초기 데이터로 이관 | `[ ]` |
| **STEP 21** | `services/` 데이터 페칭 레이어 구현 (`projects.ts`, `skills.ts`, `profile.ts`) | `[ ]` |
| **STEP 22** | `page.tsx` 정적 데이터 → DB 페칭으로 전환, 빌드 확인 | `[ ]` |

---

### 📝 Phase 3 — 핵심 기능 추가 (Week 3-4)

> 사용자 인터랙션 강화

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 23** | 문의 폼 UI 구현 (`ContactForm.tsx` — React Hook Form + Zod) | `[ ]` |
| **STEP 24** | 문의 폼 백엔드 — Server Action + DB 저장 + 이메일 발송 연동 | `[ ]` |
| **STEP 25** | 프로젝트 상세 페이지 (`/projects/[id]`) — 라우팅 + UI + 동적 메타데이터 | `[ ]` |
| **STEP 26** | 접근성(a11y) 점검 & 개선 (ARIA, 키보드 네비게이션, 색상 대비) | `[ ]` |

---

### 🛡️ Phase 4 — 관리자 기능 (Week 5-6)

> 비개발자도 콘텐츠를 관리할 수 있도록

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 27** | 관리자 인증 시스템 설정 (NextAuth.js) | `[ ]` |
| **STEP 28** | 관리자 레이아웃 & 대시보드 페이지 | `[ ]` |
| **STEP 29** | 프로젝트 CRUD 관리 페이지 | `[ ]` |
| **STEP 30** | 스킬 CRUD 관리 페이지 | `[ ]` |
| **STEP 31** | 프로필 수정 관리 페이지 | `[ ]` |
| **STEP 32** | 문의 메시지 관리 페이지 (목록, 상태 변경) | `[ ]` |
| **STEP 33** | 이미지 업로드 기능 (Cloudinary 또는 S3) | `[ ]` |

---

### 🚀 Phase 5 — 확장 기능 (Week 7+)

> 차별화 및 고도화

| STEP | 작업 | 상태 |
|------|------|------|
| **STEP 34** | 블로그 모델 추가 & 블로그 목록/상세 페이지 | `[ ]` |
| **STEP 35** | 블로그 관리자 CRUD | `[ ]` |
| **STEP 36** | YouTube API 연동 (최신 영상 자동 표시) | `[ ]` |
| **STEP 37** | 다국어 지원 (한/영 전환) | `[ ]` |
| **STEP 38** | 라이트/다크 모드 토글 (ThemeProvider 활용) | `[ ]` |
| **STEP 39** | 성능 최적화 (Lighthouse 90+ 달성) | `[ ]` |

---

### 📊 전체 진행 현황

| Phase | STEP 범위 | 진행률 |
|-------|----------|--------|
| Phase 0 — 초기 셋업 | STEP 1~4 | 0/4 |
| Phase 1 — 구조 개선 | STEP 5~16 | 0/12 |
| Phase 2 — DB 연결 | STEP 17~22 | 0/6 |
| Phase 3 — 핵심 기능 | STEP 23~26 | 0/4 |
| Phase 4 — 관리자 | STEP 27~33 | 0/7 |
| Phase 5 — 확장 | STEP 34~39 | 0/6 |
| **전체** | **STEP 1~39** | **0/39** |

---

## 부록: 주요 설정 참고

### next.config.mjs
```js
// 현재 설정 — Phase 0에서 정비 필요
const nextConfig = {
  typescript: { ignoreBuildErrors: true },  // ⚠️ 프로덕션 전 제거
  images: { unoptimized: true },            // ⚠️ 이미지 최적화 후 제거
}
```

### components.json (shadcn/ui)
```json
{
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "iconLibrary": "lucide"
}
```

### 경로 별명 (tsconfig.json)
```
@/* → ./*   (프로젝트 루트 기준)
```
