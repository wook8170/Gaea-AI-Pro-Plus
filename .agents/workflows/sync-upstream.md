---
description: Roo Code 공식 소스 반영(Upstream Sync) 워크플로우
---

이 워크플로우는 Roo Code(`upstream/main`)의 최신 변경 사항을 현재 프로젝트(`custom/main`)에 안전하게 반영하고, 리브랜딩(Gaea AI Pro+) 및 한글화 설정을 유지하기 위한 절차입니다.

### ⚠️ 주의사항

- **리브랜딩 보호**: `package.json`의 `name`, `displayName`, `publisher` 등 브랜드 관련 필드가 변경되지 않도록 주의하십시오.
- **가이드라인 준수**: `customize-rebranding-localization.md`의 원칙에 따라 코드 레벨의 식별자(변수명, 클래스명 등)는 번역하지 않습니다.

### 1단계: 업스트림 소스 가져오기

```bash
git fetch upstream
```

### 2단계: 최신 소스 병합 (Merge)

현재 브랜치가 `custom/main`인지 확인한 후 병합을 시도합니다.

```bash
git merge upstream/main
```

### 3단계: 충돌(Conflict) 해결

병합 중 충돌이 발생하면 다음 원칙에 따라 해결합니다.

- **UI 텍스트**: 한글화된 부분이 있다면 기존 한글을 유지하거나, 새 기능인 경우 한국어로 번역합니다.
- **브랜드**: "Roo Code" 또는 "Cline"으로 표기된 부분이 "Gaea AI Pro+"로 리브랜딩되어 있는지 확인합니다.
- **코드 로직**: 공식 소스의 최신 로직을 따르되, 커스텀 기능이 훼손되지 않도록 합니다.

### 4단계: 빌드 및 검증

병합 후 프로젝트가 정상적으로 작동하는지 확인하기 위해 빌드 및 패키징 워크플로우를 실행합니다.

```bash
/build-and-package
```

> [!IMPORTANT]
> 병합이 완료된 후에는 반드시 `pnpm run install:vsix -- -y`를 실행하여 빌드 무결성을 검증하십시오.
