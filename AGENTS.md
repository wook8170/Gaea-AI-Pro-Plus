# AGENTS.md

This file provides guidance to agents when working with code in this repository.

- Settings View Pattern: When working on `SettingsView`, inputs must bind to the local `cachedState`, NOT the live `useExtensionState()`. The `cachedState` acts as a buffer for user edits, isolating them from the `ContextProxy` source-of-truth until the user explicitly clicks "Save". Wiring inputs directly to the live state causes race conditions.
- Build & Package Pattern: 핵심적인 소스 코드 변경(예: 리브랜딩, 업스트림 병합, UI 변경)이 완료된 후에는 반드시 `pnpm run install:vsix -- -y`를 실행하여 빌드 무결성을 확인하고 패키징이 정상적으로 이루어지는지 검증해야 합니다. 이 과정은 `.agents/workflows/build-and-package.md` 워크플로우를 따릅니다.
- Upstream Sync Pattern: `upstream/main` 병합 시 `customize-rebranding-localization.md` 규칙을 최우선으로 적용합니다. 특히 `package.json` 및 UI 텍스트의 리브랜딩(Gaea AI Pro+) 상태가 공식 소스에 의해 덮어씌워지지 않도록 수동으로 확인해야 합니다. 상세 절차는 `.agents/workflows/sync-upstream.md`를 따릅니다.
