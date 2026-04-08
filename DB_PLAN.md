# 🗄️ DB_PLAN — 라온(Raon) 포트폴리오 데이터베이스 기획서

> **최종 갱신**: 2026-04-08  
> **관련 문서**: [DEV_PLAN.md](./DEV_PLAN.md) (Phase 2 참고)  
> **현재 상태**: 설계 단계 (구현 전)

---

## 1. DB 종류 추천

### 프로젝트 규모 분석

| 항목 | 현재 | 예상 최대 |
|------|------|----------|
| 프로젝트 수 | 3개 | ~50개 |
| 스킬 수 | 3개 | ~15개 |
| 블로그 글 수 | 0개 | ~200개 |
| 문의 메시지 | 0개 | ~1,000건/년 |
| 관리자 수 | 1명 | 1~3명 |
| 트래픽 | 소규모 | 중소규모 |

### 추천: PostgreSQL + Prisma ORM

| 선택지 | 추천도 | 이유 |
|--------|--------|------|
| **PostgreSQL + Prisma** | ⭐⭐⭐ 최우선 추천 | 타입 안정성, Next.js 생태계 최적, 무료 호스팅 가능 (Supabase/Neon) |
| SQLite + Drizzle | ⭐⭐ 차선 | 초경량, 서버리스 친화적이나 확장성 낮음 |
| MongoDB + Mongoose | ⭐ 대안 | 유연한 스키마, 하지만 이 프로젝트의 데이터는 정형적 |

### 추천 호스팅

| 서비스 | 무료 플랜 | 특징 |
|--------|----------|------|
| **Supabase** | 500MB, 무제한 API | PostgreSQL + 인증 + 스토리지 내장, 대시보드 제공 |
| **Neon** | 512MB, 무제한 프로젝트 | 서버리스 PostgreSQL, 브랜칭 지원 |
| **Vercel Postgres** | 256MB | Vercel 배포와 원클릭 연동 |
| **PlanetScale** | 5GB | MySQL 기반, 브랜칭 워크플로우 |

> **결론**: **Supabase** 또는 **Neon**의 무료 플랜으로 시작하고, 트래픽 증가 시 유료 전환.  
> ORM은 **Prisma**를 사용하여 타입 안정성과 마이그레이션 관리를 확보한다.

---

## 2. 테이블 설계

### 전체 ERD (Entity-Relationship)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Profile    │     │   Project    │     │    Skill     │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id           │     │ id           │     │ id           │
│ name         │     │ title        │     │ title        │
│ tagline      │     │ description  │     │ description  │
│ bio          │     │ image        │     │ icon         │
│ email        │     │ detailContent│     │ tags         │
│ profileImage │     │ category     │     │ sortOrder    │
│ stats{}      │     │ sortOrder    │     │ isVisible    │
│ socialLinks{}│     │ isVisible    │     │ createdAt    │
│ updatedAt    │     │ isFeatured   │     │ updatedAt    │
└──────────────┘     │ createdAt    │     └──────────────┘
                     │ updatedAt    │
                     └──────────────┘
                              │
┌──────────────┐     ┌───────┴────────┐
│   Contact    │     │  ProjectTag    │
├──────────────┤     ├────────────────┤
│ id           │     │ id             │
│ name         │     │ projectId (FK) │
│ email        │     │ name           │
│ subject      │     └────────────────┘
│ message      │
│ status       │
│ createdAt    │
│ repliedAt    │
└──────────────┘

┌──────────────┐
│  BlogPost    │  (Phase 5)
├──────────────┤
│ id           │
│ title        │
│ slug         │
│ content      │
│ excerpt      │
│ coverImage   │
│ tags         │
│ isPublished  │
│ publishedAt  │
│ createdAt    │
│ updatedAt    │
└──────────────┘
```

---

## 3. 각 테이블 필드 정의

### 3-1. `Profile` — 프로필 정보

> 단일 레코드로 관리 (사이트 전체 프로필 정보)

| 필드명 | 타입 | 필수 | 기본값 | 설명 |
|--------|------|------|--------|------|
| `id` | String (cuid) | ✅ | 자동 생성 | PK |
| `name` | String | ✅ | — | 이름 (예: "라온") |
| `nameEn` | String | ❌ | — | 영문 이름 (예: "Raon") |
| `tagline` | String | ✅ | — | 한 줄 소개 (예: "로컬 트래블 크리에이터") |
| `bio` | String (Text) | ✅ | — | 경력 요약 (About 섹션 본문) |
| `philosophy` | String (Text) | ❌ | — | 나의 철학 (About 섹션) |
| `email` | String | ✅ | — | 연락 이메일 |
| `profileImage` | String | ❌ | — | 프로필 사진 URL |
| `countriesVisited` | Int | ❌ | 0 | 방문 국가 수 |
| `subscribers` | String | ❌ | — | 구독자 수 표시 (예: "1.7만") |
| `contentCount` | Int | ❌ | 0 | 콘텐츠 수 |
| `instagramUrl` | String | ❌ | — | Instagram URL |
| `youtubeUrl` | String | ❌ | — | YouTube URL |
| `tiktokUrl` | String | ❌ | — | TikTok URL |
| `updatedAt` | DateTime | ✅ | 자동 | 최종 수정 시간 |

```prisma
model Profile {
  id              String   @id @default(cuid())
  name            String
  nameEn          String?
  tagline         String
  bio             String   @db.Text
  philosophy      String?  @db.Text
  email           String
  profileImage    String?
  countriesVisited Int     @default(0)
  subscribers     String?
  contentCount    Int      @default(0)
  instagramUrl    String?
  youtubeUrl      String?
  tiktokUrl       String?
  updatedAt       DateTime @updatedAt
}
```

---

### 3-2. `Project` — 프로젝트

| 필드명 | 타입 | 필수 | 기본값 | 설명 |
|--------|------|------|--------|------|
| `id` | String (cuid) | ✅ | 자동 생성 | PK |
| `title` | String | ✅ | — | 프로젝트 제목 |
| `description` | String | ✅ | — | 짧은 설명 (카드에 표시) |
| `detailContent` | String (Text) | ❌ | — | 상세 설명 (상세 페이지, Markdown 가능) |
| `image` | String | ❌ | — | 대표 이미지 URL |
| `category` | String | ❌ | — | 카테고리 (예: "협업", "시리즈", "크루") |
| `externalUrl` | String | ❌ | — | 외부 링크 (YouTube 영상 등) |
| `sortOrder` | Int | ✅ | 0 | 정렬 순서 (작을수록 먼저) |
| `isVisible` | Boolean | ✅ | true | 표시 여부 |
| `isFeatured` | Boolean | ✅ | false | 메인 페이지 노출 여부 |
| `tags` | ProjectTag[] | ❌ | — | 프로젝트 태그 (1:N 관계) |
| `createdAt` | DateTime | ✅ | 자동 | 생성 시간 |
| `updatedAt` | DateTime | ✅ | 자동 | 수정 시간 |

```prisma
model Project {
  id            String       @id @default(cuid())
  title         String
  description   String
  detailContent String?      @db.Text
  image         String?
  category      String?
  externalUrl   String?
  sortOrder     Int          @default(0)
  isVisible     Boolean      @default(true)
  isFeatured    Boolean      @default(false)
  tags          ProjectTag[]
  createdAt     DateTime     @default(now())
  updatedAt     DateTime     @updatedAt
}

model ProjectTag {
  id        String  @id @default(cuid())
  name      String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@index([projectId])
}
```

---

### 3-3. `Skill` — 스킬/강점

| 필드명 | 타입 | 필수 | 기본값 | 설명 |
|--------|------|------|--------|------|
| `id` | String (cuid) | ✅ | 자동 생성 | PK |
| `title` | String | ✅ | — | 스킬명 (예: "콘텐츠 제작") |
| `description` | String (Text) | ✅ | — | 스킬 설명 |
| `icon` | String | ❌ | — | 아이콘 이름 (Lucide 아이콘명, 예: "Video") |
| `tags` | String[] | ❌ | [] | 관련 태그 배열 (예: ["Premiere Pro", "촬영"]) |
| `sortOrder` | Int | ✅ | 0 | 정렬 순서 |
| `isVisible` | Boolean | ✅ | true | 표시 여부 |
| `createdAt` | DateTime | ✅ | 자동 | 생성 시간 |
| `updatedAt` | DateTime | ✅ | 자동 | 수정 시간 |

```prisma
model Skill {
  id          String   @id @default(cuid())
  title       String
  description String   @db.Text
  icon        String?
  tags        String[] @default([])
  sortOrder   Int      @default(0)
  isVisible   Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

### 3-4. `Contact` — 문의 메시지

| 필드명 | 타입 | 필수 | 기본값 | 설명 |
|--------|------|------|--------|------|
| `id` | String (cuid) | ✅ | 자동 생성 | PK |
| `name` | String | ✅ | — | 문의자 이름 |
| `email` | String | ✅ | — | 문의자 이메일 |
| `subject` | String | ❌ | — | 문의 제목 |
| `message` | String (Text) | ✅ | — | 문의 내용 |
| `status` | Enum | ✅ | UNREAD | 상태 (UNREAD / READ / REPLIED) |
| `createdAt` | DateTime | ✅ | 자동 | 접수 시간 |
| `repliedAt` | DateTime | ❌ | — | 답변 시간 |

```prisma
enum ContactStatus {
  UNREAD
  READ
  REPLIED
}

model Contact {
  id        String        @id @default(cuid())
  name      String
  email     String
  subject   String?
  message   String        @db.Text
  status    ContactStatus @default(UNREAD)
  createdAt DateTime      @default(now())
  repliedAt DateTime?
}
```

---

### 3-5. `BlogPost` — 블로그 글 (Phase 5)

| 필드명 | 타입 | 필수 | 기본값 | 설명 |
|--------|------|------|--------|------|
| `id` | String (cuid) | ✅ | 자동 생성 | PK |
| `title` | String | ✅ | — | 글 제목 |
| `slug` | String (unique) | ✅ | — | URL 슬러그 (예: "egypt-local-food") |
| `content` | String (Text) | ✅ | — | 본문 (Markdown) |
| `excerpt` | String | ❌ | — | 요약문 (목록 표시용) |
| `coverImage` | String | ❌ | — | 커버 이미지 URL |
| `tags` | String[] | ❌ | [] | 태그 배열 |
| `isPublished` | Boolean | ✅ | false | 공개 여부 |
| `publishedAt` | DateTime | ❌ | — | 공개 시간 |
| `createdAt` | DateTime | ✅ | 자동 | 생성 시간 |
| `updatedAt` | DateTime | ✅ | 자동 | 수정 시간 |

```prisma
model BlogPost {
  id          String    @id @default(cuid())
  title       String
  slug        String    @unique
  content     String    @db.Text
  excerpt     String?
  coverImage  String?
  tags        String[]  @default([])
  isPublished Boolean   @default(false)
  publishedAt DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
```

---

## 4. API 엔드포인트 목록

### 4-1. 공개 API (인증 불필요)

| Method | 엔드포인트 | 설명 | 응답 |
|--------|-----------|------|------|
| `GET` | `/api/profile` | 프로필 정보 조회 | `Profile` 객체 |
| `GET` | `/api/projects` | 공개 프로젝트 목록 | `Project[]` (isVisible=true) |
| `GET` | `/api/projects/[id]` | 프로젝트 상세 조회 | `Project` 객체 |
| `GET` | `/api/skills` | 공개 스킬 목록 | `Skill[]` (isVisible=true) |
| `POST` | `/api/contact` | 문의 메시지 전송 | `{ success: boolean }` |

### 4-2. 관리자 API (인증 필요 — Phase 4)

| Method | 엔드포인트 | 설명 |
|--------|-----------|------|
| **Profile** | | |
| `PUT` | `/api/admin/profile` | 프로필 정보 수정 |
| **Projects** | | |
| `GET` | `/api/admin/projects` | 전체 프로젝트 목록 (비공개 포함) |
| `POST` | `/api/admin/projects` | 프로젝트 생성 |
| `PUT` | `/api/admin/projects/[id]` | 프로젝트 수정 |
| `DELETE` | `/api/admin/projects/[id]` | 프로젝트 삭제 |
| **Skills** | | |
| `GET` | `/api/admin/skills` | 전체 스킬 목록 |
| `POST` | `/api/admin/skills` | 스킬 생성 |
| `PUT` | `/api/admin/skills/[id]` | 스킬 수정 |
| `DELETE` | `/api/admin/skills/[id]` | 스킬 삭제 |
| **Contacts** | | |
| `GET` | `/api/admin/contacts` | 문의 목록 조회 |
| `PUT` | `/api/admin/contacts/[id]` | 문의 상태 변경 |
| `DELETE` | `/api/admin/contacts/[id]` | 문의 삭제 |
| **Blog** (Phase 5) | | |
| `GET` | `/api/admin/posts` | 전체 블로그 글 목록 |
| `POST` | `/api/admin/posts` | 글 작성 |
| `PUT` | `/api/admin/posts/[id]` | 글 수정 |
| `DELETE` | `/api/admin/posts/[id]` | 글 삭제 |

### 4-3. API 구현 방식

> **Server Actions vs API Routes** — 프로젝트 규모와 Next.js 16의 방향성을 고려하여 **Server Actions** 우선 사용.  
> 외부에서 호출이 필요한 경우에만 API Routes로 구현.

| 방식 | 사용 대상 | 예시 |
|------|----------|------|
| **Server Actions** | 폼 제출, 관리자 CRUD | 문의 전송, 프로젝트 생성/수정/삭제 |
| **API Routes** | 공개 데이터 조회, 외부 연동 | 프로젝트 목록, 프로필 조회 |

---

## 5. 정적 데이터 → DB 전환 대상 목록

현재 `page.tsx`에 하드코딩된 데이터와 DB 전환 매핑:

| # | 현재 위치 | 변수/데이터 | 전환 대상 테이블 | 우선순위 |
|---|----------|-----------|----------------|----------|
| 1 | `page.tsx:27-32` | `navItems` | ❌ 전환하지 않음 (고정 구조) | — |
| 2 | `page.tsx:34-56` | `skills[]` | `Skill` 테이블 | 🔴 높음 |
| 3 | `page.tsx:58-78` | `projects[]` | `Project` 테이블 | 🔴 높음 |
| 4 | `page.tsx:270` | 프로필 이미지 URL | `Profile.profileImage` | 🔴 높음 |
| 5 | `page.tsx:212` | "30개국 여행" 텍스트 | `Profile.countriesVisited` | 🟡 중간 |
| 6 | `page.tsx:216-218` | 이름 "라온 (Raon)" | `Profile.name` / `Profile.nameEn` | 🟡 중간 |
| 7 | `page.tsx:219-221` | 태그라인 "로컬 트래블 크리에이터" | `Profile.tagline` | 🟡 중간 |
| 8 | `page.tsx:223-225` | 소개 문구 | `Profile.bio` | 🟡 중간 |
| 9 | `page.tsx:240-257` | 소셜 링크 (Instagram, YouTube) | `Profile.instagramUrl` / `Profile.youtubeUrl` | 🟡 중간 |
| 10 | `page.tsx:277-283` | 구독자 수, 채널명 | `Profile.subscribers` | 🟡 중간 |
| 11 | `page.tsx:318-323` | About 경력 요약 | `Profile.bio` | 🟡 중간 |
| 12 | `page.tsx:329-333` | About 나의 철학 | `Profile.philosophy` | 🟡 중간 |
| 13 | `page.tsx:358-373` | About 통계 (방문 국가, 구독자, 콘텐츠) | `Profile` 필드들 | 🟡 중간 |
| 14 | `page.tsx:488, 507, 531` | 이메일 (`raon@example.com`) | `Profile.email` | 🔴 높음 |
| 15 | `page.tsx:340-354` | About 해시태그 | `Profile` 또는 별도 관리 | 🟢 낮음 |

### 전환하지 않을 항목

| 데이터 | 이유 |
|--------|------|
| `navItems` (네비게이션) | 구조적으로 고정. 변경 시 코드 수정이 필요한 수준 |
| 저작권 연도 | `new Date().getFullYear()`로 자동화 |
| 섹션 제목 ("About Me", "스킬 & 강점" 등) | UI 구조의 일부, 다국어 지원 시 i18n으로 관리 |

---

## 6. 연결 순서 (우선순위별 단계 정리)

### Step 1: 환경 설정 (Day 1)

- [ ] Prisma 설치 (`pnpm add prisma @prisma/client`)
- [ ] Prisma 초기화 (`npx prisma init`)
- [ ] DB 호스팅 선택 및 계정 생성 (Supabase 또는 Neon)
- [ ] `.env.local`에 `DATABASE_URL` 설정
- [ ] `.gitignore`에 `.env.local` 추가 확인
- [ ] `.env.example` 템플릿 파일 생성

### Step 2: 스키마 정의 & 마이그레이션 (Day 1~2)

- [ ] `prisma/schema.prisma`에 모든 모델 정의
- [ ] 초기 마이그레이션 실행 (`npx prisma migrate dev --name init`)
- [ ] Prisma Client 생성 확인 (`npx prisma generate`)
- [ ] `lib/db.ts`에 Prisma Client 싱글턴 인스턴스 설정

```typescript
// lib/db.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
```

### Step 3: 시드 데이터 (Day 2)

- [ ] `prisma/seed.ts` 작성 — 현재 하드코딩된 데이터를 DB 초기 데이터로 이관
- [ ] `npx prisma db seed` 실행

```typescript
// prisma/seed.ts (예시)
import { db } from '../lib/db'

async function main() {
  // Profile
  await db.profile.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      name: '라온',
      nameEn: 'Raon',
      tagline: '로컬 트래블 크리에이터',
      bio: '태국 치앙마이 두 달 살기부터...',
      email: 'raon@example.com', // 실제 이메일로 교체
      countriesVisited: 30,
      subscribers: '1.7만',
      contentCount: 100,
      instagramUrl: 'https://www.instagram.com/where_is_raon/',
      youtubeUrl: 'https://www.youtube.com/@whereisraon',
    },
  })

  // Skills
  await db.skill.createMany({
    data: [
      { title: '콘텐츠 제작', description: 'Premiere Pro를 활용한...', icon: 'Video', tags: ['Premiere Pro', '영상 기획', '촬영'], sortOrder: 1 },
      { title: '액티비티 특화', description: '프리다이빙 자격증 보유...', icon: 'Waves', tags: ['프리다이빙', '수중촬영', '아웃도어'], sortOrder: 2 },
      { title: '비즈니스', description: '마이크로 인플루언서...', icon: 'Users', tags: ['여행 컨설팅', '팸투어 기획', '네트워크 관리'], sortOrder: 3 },
    ],
  })

  // Projects
  await db.project.createMany({
    data: [
      { title: 'Grab 협업 콘텐츠 제작', description: '동남아 이동의 필수품...', image: '/images/projects/grab.jpg', sortOrder: 1, isFeatured: true },
      { title: '마이크로 인플루언서 크루 결성', description: '여행 유튜버 연합...', image: '/images/projects/crew.jpg', sortOrder: 2, isFeatured: true },
      { title: "'Where is Raon' 로컬 시리즈", description: '이집트, 태국, 베트남...', image: '/images/projects/local-series.jpg', sortOrder: 3, isFeatured: true },
    ],
  })
}

main()
```

### Step 4: 데이터 페칭 레이어 (Day 3)

- [ ] `types/` 폴더에 TypeScript 타입 정의 (Prisma 자동 생성 타입 활용)
- [ ] `services/` 폴더에 데이터 조회 함수 작성

```typescript
// services/projects.ts
import { db } from '@/lib/db'

export async function getFeaturedProjects() {
  return db.project.findMany({
    where: { isVisible: true, isFeatured: true },
    orderBy: { sortOrder: 'asc' },
    include: { tags: true },
  })
}

export async function getProjectById(id: string) {
  return db.project.findUnique({
    where: { id },
    include: { tags: true },
  })
}
```

```typescript
// services/skills.ts
import { db } from '@/lib/db'

export async function getVisibleSkills() {
  return db.skill.findMany({
    where: { isVisible: true },
    orderBy: { sortOrder: 'asc' },
  })
}
```

```typescript
// services/profile.ts
import { db } from '@/lib/db'

export async function getProfile() {
  return db.profile.findFirst()
}
```

### Step 5: 페이지 연동 (Day 3~4)

- [ ] `page.tsx`에서 정적 상수 제거 → 서비스 함수로 교체
- [ ] 서버 컴포넌트에서 직접 데이터 페칭 (RSC 활용)

```typescript
// app/page.tsx (변경 후)
import { getFeaturedProjects } from '@/services/projects'
import { getVisibleSkills } from '@/services/skills'
import { getProfile } from '@/services/profile'

export default async function RaonPortfolio() {
  const [profile, skills, projects] = await Promise.all([
    getProfile(),
    getVisibleSkills(),
    getFeaturedProjects(),
  ])

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection profile={profile} />
      <AboutSection profile={profile} />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />
      <CTASection email={profile?.email} />
      <Footer profile={profile} />
    </main>
  )
}
```

> ⚠️ 이 단계에서 `"use client"` 지시문을 제거하고, 인터랙티브한 부분(Header의 스크롤 감지, AnimatedSection 등)만 별도 클라이언트 컴포넌트로 분리해야 한다.

### Step 6: 검증 (Day 4~5)

- [ ] 로컬 개발 서버에서 데이터 정상 렌더링 확인
- [ ] DB 데이터 수정 → 화면 반영 확인
- [ ] 빈 데이터 / 에러 상황 테스트
- [ ] Prisma Studio로 데이터 관리 테스트 (`npx prisma studio`)
- [ ] 빌드 테스트 (`pnpm build`)

---

## 부록: Prisma 전체 스키마 (prisma/schema.prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Profile {
  id               String   @id @default(cuid())
  name             String
  nameEn           String?
  tagline          String
  bio              String   @db.Text
  philosophy       String?  @db.Text
  email            String
  profileImage     String?
  countriesVisited Int      @default(0)
  subscribers      String?
  contentCount     Int      @default(0)
  instagramUrl     String?
  youtubeUrl       String?
  tiktokUrl        String?
  updatedAt        DateTime @updatedAt
}

model Project {
  id            String       @id @default(cuid())
  title         String
  description   String
  detailContent String?      @db.Text
  image         String?
  category      String?
  externalUrl   String?
  sortOrder     Int          @default(0)
  isVisible     Boolean      @default(true)
  isFeatured    Boolean      @default(false)
  tags          ProjectTag[]
  createdAt     DateTime     @default(now())
  updatedAt     DateTime     @updatedAt
}

model ProjectTag {
  id        String  @id @default(cuid())
  name      String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  projectId String

  @@index([projectId])
}

model Skill {
  id          String   @id @default(cuid())
  title       String
  description String   @db.Text
  icon        String?
  tags        String[] @default([])
  sortOrder   Int      @default(0)
  isVisible   Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum ContactStatus {
  UNREAD
  READ
  REPLIED
}

model Contact {
  id        String        @id @default(cuid())
  name      String
  email     String
  subject   String?
  message   String        @db.Text
  status    ContactStatus @default(UNREAD)
  createdAt DateTime      @default(now())
  repliedAt DateTime?
}

model BlogPost {
  id          String    @id @default(cuid())
  title       String
  slug        String    @unique
  content     String    @db.Text
  excerpt     String?
  coverImage  String?
  tags        String[]  @default([])
  isPublished Boolean   @default(false)
  publishedAt DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
```
