---
description: 프로젝트 빌드 및 VSIX 패키징 자동화 워크플로우
---

// turbo-all
이 워크플로우는 프로젝트의 최신 소스 코드를 빌드하고 VS Code 확장 프로그램(`.vsix`)으로 패키징하는 과정을 자동화합니다.

1. 의존성 설치 및 환경 준비

```bash
pnpm install --frozen-lockfile
```

2. 기존 빌드 아티팩트 정리

```bash
pnpm clean
```

3. CLI 빌드

```bash
npx turbo build --filter=@roo-code/cli
```

4. VS Code 확장 프로그램 빌드 및 패키징

```bash
pnpm vsix
```

> [!TIP] > `pnpm run install:vsix -- -y` 명령어를 사용하면 위 단계(1, 2, 4, 5)를 한 번에 실행할 수 있습니다. (CLI 빌드는 `pnpm build`를 포함한 환경에서 통합 실행 가능합니다.)
