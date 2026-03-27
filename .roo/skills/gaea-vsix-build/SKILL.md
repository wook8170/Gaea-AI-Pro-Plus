---
name: gaea-vsix-build
description: Gaea AI Pro+ VSIX를 안정적으로 빌드/검증하는 표준 절차입니다. 배포용 VSIX 생성, 파일명 규칙 확인, pnpm 인식 이슈 우회가 필요할 때 사용하세요.
---

# Gaea AI Pro+ VSIX 빌드 스킬

## 이 스킬을 사용하는 경우

- 배포용 VSIX 파일을 생성해야 할 때
- VSIX 파일명이 `gaea-ai-pro-plus-<version>.vsix` 규칙으로 나와야 할 때
- `pnpm` 실행 인식 문제(`pnpm: command not found`)를 우회해야 할 때

## 이 스킬을 사용하지 않는 경우

- 단순 개발 모드(F5) 실행만 필요할 때
- 코드 수정 없이 문서 확인만 할 때

## 기준 경로

- 리포 루트: `Gaea-AI-Pro-Plus/`
- 확장 패키지: `Gaea-AI-Pro-Plus/src/`
- 결과물 폴더: `Gaea-AI-Pro-Plus/bin/`

## 선행 조건

1. Node 버전 확인(권장: `20.19.2`)
2. 의존성 설치

```bash
corepack pnpm --dir ./Gaea-AI-Pro-Plus install --frozen-lockfile
```

## 기본 빌드 명령

```bash
corepack pnpm --dir ./Gaea-AI-Pro-Plus/src vsix
```

이 명령은 `src/package.json`의 `vsix` 스크립트를 실행하며, 현재 설정상 출력 파일명은 아래 규칙을 따릅니다.

- `gaea-ai-pro-plus-${npm_package_version}.vsix`

## pnpm 인식 이슈가 있을 때(권장 우회)

일부 환경에서 prepublish 단계에서 `pnpm` 실행 파일을 찾지 못할 수 있습니다. 아래 우회 명령을 사용하세요.

```bash
mkdir -p ./Gaea-AI-Pro-Plus/src/.tmp-bin && \
printf '%s\n' '#!/bin/sh' 'exec corepack pnpm "$@"' > ./Gaea-AI-Pro-Plus/src/.tmp-bin/pnpm && \
chmod +x ./Gaea-AI-Pro-Plus/src/.tmp-bin/pnpm && \
PATH="$(pwd)/Gaea-AI-Pro-Plus/src/.tmp-bin:$PATH" corepack pnpm --dir ./Gaea-AI-Pro-Plus/src vsix && \
rm -rf ./Gaea-AI-Pro-Plus/src/.tmp-bin
```

## 결과 확인

```bash
ls -l ./Gaea-AI-Pro-Plus/bin/gaea-ai-pro-plus-*.vsix
```

예상 결과 예시:

- `Gaea-AI-Pro-Plus/bin/gaea-ai-pro-plus-3.51.2.vsix`

## 설치(선택)

```bash
code --install-extension ./Gaea-AI-Pro-Plus/bin/gaea-ai-pro-plus-<version>.vsix
```

## 트러블슈팅

- 엔진 경고(`wanted node 20.19.2`)는 경고일 수 있으나, 실패가 아니라면 산출물 검증 후 진행 가능
- 산출물이 이전 파일명으로 생성되면 `src/package.json`의 `scripts.vsix`에서 `--out` 경로를 확인
- 파일이 너무 많이 포함되었다는 경고는 패키징 경고이며, 우선 기능 배포에는 영향이 없을 수 있음

## 체크리스트

- [ ] `src/package.json`의 `vsix` 출력 경로가 `gaea-ai-pro-plus-...` 규칙인지 확인
- [ ] 빌드 성공 로그(`DONE  Packaged`) 확인
- [ ] `bin/`에 원하는 파일명으로 생성되었는지 확인
- [ ] 필요 시 VS Code 수동 설치로 동작 확인
