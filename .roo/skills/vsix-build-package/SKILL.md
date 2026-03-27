---
name: vsix-build-package
description: VSIX 빌드/패키징 전용 절차입니다. 기존 VSIX 정리 후 pnpm build, pnpm vsix를 순서대로 실행하고 산출물을 검증할 때 사용합니다.
---

# VSIX 빌드/패키징 스킬

## 사용 목적

- 프로젝트의 VSIX를 표준 절차로 빌드/패키징할 때 사용합니다.
- 기존 산출물 정리부터 새 산출물 확인까지 한 번에 수행합니다.

## 사전 조건

- Node.js와 pnpm(또는 corepack pnpm)을 사용할 수 있어야 합니다.
- 실행 디렉토리는 `Gaea-AI-Pro-Plus/src` 기준입니다.

## 실행 절차

1. 기존 VSIX 정리
2. `pnpm build`
3. `pnpm vsix`
4. 산출물 확인

### 예시 명령

```bash
rm -f ./Gaea-AI-Pro-Plus/bin/*.vsix
corepack pnpm --dir ./Gaea-AI-Pro-Plus/src build
corepack pnpm --dir ./Gaea-AI-Pro-Plus/src vsix
ls -l ./Gaea-AI-Pro-Plus/bin/*.vsix
```

## 결과물 확인 경로

- `Gaea-AI-Pro-Plus/bin/*.vsix`

## 실패 시 점검 포인트

- 의존성이 설치되어 있는지 확인 (`pnpm install` 필요 여부)
- Node 버전 경고가 있는지 확인 (엔진 경고/버전 불일치)
- `Gaea-AI-Pro-Plus/src/package.json`에 `build`, `vsix` 스크립트가 존재하는지 확인
