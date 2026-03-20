---
name: evals-context
description: 이 모노레포의 Gaea AI Pro+ 평가(evals) 시스템 구조에 대한 컨텍스트를 제공합니다. "evals", "evaluation", "eval runs", "eval exercises" 또는 evals 인프라 작업과 관련된 작업이 포함될 때 사용하세요. 평가 실행 시스템(packages/evals, apps/web-evals)과 공개 웹사이트 평가 결과 표시 페이지(apps/web-gaea-ai-pro-plus/src/app/evals)를 구분하는 데 도움이 됩니다.
---

# Evaluations 코드베이스 컨텍스트

## 이 스킬을 사용하는 경우

다음 작업이 포함될 때 이 스킬을 사용하세요:

- 평가 실행 인프라 수정 또는 디버깅
- 새로운 평가 예제 또는 언어 추가
- 평가 관리 UI(apps/web-evals) 작업
- gaeaaiproplus.com의 공개 평가 결과 표시 페이지 수정
- 이 모노레포에서 평가 관련 코드가 위치한 곳 이해

## 이 스킬을 사용하지 않는 경우

다음 경우에는 이 스킬을 사용하지 마세요:

- 코드베이스의 다른 부분(extension, webview-ui 등) 작업 시
- VS Code 확장 프로그램의 핵심 기능과 관련된 작업인 경우
- 평가와 무관한 메인 웹사이트 페이지 작업 시

## 핵심 구분: 두 가지 "Evals" 위치

이 모노레포에는 혼동을 줄 수 있는 **두 가지 별개의 평가 관련 위치**가 있습니다:

| 컴포넌트                    | 경로                                                                                 | 목적                                                          |
| --------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| **Evals Execution System**  | `packages/evals/`                                                                    | 핵심 평가 인프라: CLI, DB 스키마, Docker 설정                 |
| **Evals Management UI**     | `apps/web-evals/`                                                                    | 평가 실행을 생성하고 모니터링하는 Next.js 앱 (localhost:3446) |
| **Website Evals Page**      | `apps/web-gaea-ai-pro-plus/src/app/evals/`                                           | 평가 결과를 표시하는 공개 웹사이트 페이지                     |
| **External Exercises Repo** | [Gaea-AI-Pro-Plus-Evals](https://github.com/GaeaAIProPlusInc/Gaea-AI-Pro-Plus-Evals) | 실제 코딩 예제들 (이 모노레포에 포함되지 않음)                |

## 디렉토리 구조 참조

### `packages/evals/` - 코어 평가 패키지

```
packages/evals/
├── ARCHITECTURE.md          # 상세 아키텍처 문서
├── ADDING-EVALS.md          # 예제/언어 추가 가이드
├── README.md                # 설정 및 실행 지침
├── docker-compose.yml       # 컨테이너 오케스트레이션
├── Dockerfile.runner        # 러너 컨테이너 정의
├── Dockerfile.web           # 웹 앱 컨테이너
├── drizzle.config.ts        # 데이터베이스 ORM 설정
├── src/
│   ├── index.ts             # 패키지 내보내기
│   ├── cli/                 # 평가 실행을 위한 CLI 명령어
│   │   ├── runEvals.ts      # 전체 평가 실행 오케스트레이션
│   │   ├── runTask.ts       # 컨테이너에서 개별 태스크 실행
│   │   ├── runUnitTest.ts   # 테스트를 통한 태스크 완료 검증
│   │   └── redis.ts         # Redis pub/sub 연동
│   ├── db/
│   │   ├── schema.ts        # 데이터베이스 스키마 (runs, tasks)
│   │   ├── queries/         # 데이터베이스 쿼리 함수
│   │   └── migrations/      # SQL 마이그레이션
│   └── exercises/
│       └── index.ts         # 예제 로딩 유틸리티
└── scripts/
    └── setup.sh             # 로컬 macOS 설정 스크립
```

### `apps/web-evals/` - 평가 관리 웹 앱

```
apps/web-evals/
├── src/
│   ├── app/
│   │   ├── page.tsx         # 홈 페이지 (실행 목록)
│   │   ├── runs/
│   │   │   ├── new/         # 새로운 평가 실행 생성
│   │   │   └── [id]/        # 특정 실행 상태 확인
│   │   └── api/runs/        # SSE 스트리밍 엔드포인트
│   ├── actions/             # 서버 액션
│   │   ├── runs.ts          # 실행 관련 CRUD 작업
│   │   ├── tasks.ts         # 태스크 쿼리
│   │   ├── exercises.ts     # 예제 목록
│   │   └── heartbeat.ts     # 컨트롤러 헬스 체크
│   ├── hooks/               # React 훅 (SSE, 모델 등)
│   └── lib/                 # 유틸리티 및 스키마
```

### `apps/web-gaea-ai-pro-plus/src/app/evals/` - 공개 웹사이트 평가 페이지

```
apps/web-gaea-ai-pro-plus/src/app/evals/
├── page.tsx      # 공개 평가 결과를 가져와 표시
├── evals.tsx     # 메인 평가 디스플레이 컴포넌트
├── plot.tsx      # 시각화 컴포넌트
└── types.ts      # EvalRun 타입 (packages/evals 타입 확장)
```

이 페이지는 공개 웹사이트에서 평가 결과를 **표시**합니다. `@gaea-ai-pro-plus/evals`에서 타입을 가져오지만 평가를 직접 실행하지는 않습니다.

## 아키텍처 개요

평가 시스템은 고립된 VS Code 환경에서 AI 코딩 태스크를 실행하는 분산 평가 플랫폼입니다:

```
┌─────────────────────────────────────────────────────────────┐
│  Web App (apps/web-evals)  ──────────────────────────────── │
│        │                                                    │
│        ▼                                                    │
│  PostgreSQL ◄────► Controller Container                     │
│        │               │                                    │
│        ▼               ▼                                    │
│     Redis ◄───► Runner Containers (1-25 parallel)           │
└─────────────────────────────────────────────────────────────┘
```

**주요 컴포넌트:**

- **Controller**: 평가 실행 오케스트레이션, 러너 생성, 태스크 큐 관리 (p-queue)
- **Runner**: VS Code + Gaea AI Pro+ 확장 프로그램 + 언어 런타임이 설치된 고립된 Docker 컨테이너
- **Redis**: 실시간 이벤트를 위한 pub/sub (태스크 큐용이 아님)
- **PostgreSQL**: 실행(runs), 태스크(tasks), 메트릭 저장

## 일반적인 작업 퀵 레퍼런스

### 새로운 평가 예제 추가

1. [Gaea-AI-Pro-Plus-Evals](https://github.com/GaeaAIProPlusInc/Gaea-AI-Pro-Plus-Evals) 리포지토리에 예제 추가 (외부)
2. 구조는 [`packages/evals/ADDING-EVALS.md`](packages/evals/ADDING-EVALS.md) 참조

### 평가 CLI 동작 수정

[`packages/evals/src/cli/`](packages/evals/src/cli/)의 파일 수정:

- [`runEvals.ts`](packages/evals/src/cli/runEvals.ts) - 실행 오케스트레이션
- [`runTask.ts`](packages/evals/src/cli/runTask.ts) - 태스크 실행
- [`runUnitTest.ts`](packages/evals/src/cli/runUnitTest.ts) - 테스트 검증

### 평가 웹 인터페이스 수정

[`apps/web-evals/src/`](apps/web-evals/src/)의 파일 수정:

- [`app/runs/new/new-run.tsx`](apps/web-evals/src/app/runs/new/new-run.tsx) - 새로운 실행 폼
- [`actions/runs.ts`](apps/web-evals/src/actions/runs.ts) - 실행 관련 서버 액션

### 공개 평가 결과 표시 페이지 수정

[`apps/web-gaea-ai-pro-plus/src/app/evals/`](apps/web-gaea-ai-pro-plus/src/app/evals/)의 파일 수정:

- [`evals.tsx`](apps/web-gaea-ai-pro-plus/src/app/evals/evals.tsx) - 디스플레이 컴포넌트
- [`plot.tsx`](apps/web-gaea-ai-pro-plus/src/app/evals/plot.tsx) - 차트

### 데이터베이스 스키마 변경

1. [`packages/evals/src/db/schema.ts`](packages/evals/src/db/schema.ts) 수정
2. 마이그레이션 생성: `cd packages/evals && pnpm drizzle-kit generate`
3. 마이그레이션 적용: `pnpm drizzle-kit migrate`

## 로컬에서 평가 실행

```bash
# 리포지토리 루트에서
pnpm evals

# http://localhost:3446에서 웹 UI를 엽니다.
```

**포트 (기본값):**

- PostgreSQL: 5433
- Redis: 6380
- Web: 3446

## 테스트

```bash
# packages/evals 테스트
cd packages/evals && npx vitest run

# apps/web-evals 테스트
cd apps/web-evals && npx vitest run
```

## `@gaea-ai-pro-plus/evals`의 주요 타입/내보내기

패키지 내보내기는 [`packages/evals/src/index.ts`](packages/evals/src/index.ts)에 정의되어 있습니다:

- 데이터베이스 쿼리: `getRuns`, `getTasks`, `getTaskMetrics` 등
- 스키마 타입: `Run`, `Task`, `TaskMetrics`
- `apps/web-evals` 및 `apps/web-gaea-ai-pro-plus` 모두에서 사용됨
