---
description: "Gaea AI Pro+ CLI의 새로운 릴리스 준비"
argument-hint: "[버전-설명]"
mode: code
---

1. 지난 CLI 릴리스 이후의 변경 사항을 식별합니다:

    - 마지막 CLI 릴리스 태그 확인: `gh release list --limit 10 | grep "cli-v"`
    - 마지막 릴리스 이후의 변경 로그 확인: `git log cli-v<last-version>..HEAD -- apps/cli --oneline`
    - 또는 커밋되지 않은 변경 사항 확인: `git diff --stat -- apps/cli`

2. 변경 사항을 검토하고 요약하여 적절한 변경 로그(Changelog) 항목을 결정합니다. 유형별로 그룹화하세요:

    - **Added**: 새로운 기능
    - **Changed**: 기존 기능의 변경
    - **Fixed**: 버그 수정
    - **Removed**: 제거된 기능
    - **Tests**: 새로운 또는 업데이트된 테스트

3. `apps/cli/package.json`의 버전을 올립니다:

    - 버그 수정 및 미세한 변경의 경우 패치 버전 증분 (예: 0.0.43 → 0.0.44)
    - 새로운 기능의 경우 마이너 버전 증분 (예: 0.0.43 → 0.1.0)
    - 중대한 변경(Breaking Changes)의 경우 메이저 버전 증분 (예: 0.0.43 → 1.0.0)

4. `apps/cli/CHANGELOG.md`에 새로운 항목을 업데이트합니다:

    - 헤더 아래 상단에 다음 형식으로 새 섹션을 추가합니다:

    ```markdown
    ## [X.Y.Z] - YYYY-MM-DD

    ### Added

    - 새로운 기능에 대한 설명

    ### Changed

    - 변경 사항에 대한 설명

    ### Fixed

    - 버그 수정에 대한 설명
    ```

    - 날짜는 YYYY-MM-DD 형식을 사용합니다.
    - 도움이 될 경우 관련 소스 파일에 대한 링크를 포함합니다.
    - 사용자 관점에서 변경 사항을 설명합니다.

5. 릴리스 브랜치를 생성하고 변경 사항을 커밋합니다:

    ```bash
    # main 브랜치가 최신 상태인지 확인
    git checkout main
    git pull origin main

    # 릴리스를 위한 새 브랜치 생성
    git checkout -b cli-release-v<version>

    # 버전 업 및 변경 로그 업데이트 커밋
    git add apps/cli/package.json apps/cli/CHANGELOG.md
    git commit -m "chore(cli): prepare release v<version>"

    # 브랜치를 원격 저장소에 푸시
    git push -u origin cli-release-v<version>
    ```

6. 릴리스를 위한 풀 리퀘스트(PR)를 생성합니다:

    ```bash
    gh pr create --title "chore(cli): prepare release v<version>" \
        --body "## CLI Release v<version>

    이 PR은 CLI 릴리스 v<version>을 준비합니다.

    ### 변경 사항
    - package.json 버전 업데이트
    - CHANGELOG 업데이트

    ### 체크리스트
    - [ ] 버전 번호가 정확함
    - [ ] 변경 로그 항목이 완전하고 정확함
    - [ ] 모든 CI 체크 통과" \
        --base main
    ```
