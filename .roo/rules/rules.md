# Code Quality Rules

1. Test Coverage:

    - Before attempting completion, always make sure that any code changes have test coverage
    - Ensure all tests pass before submitting changes
    - The vitest framework is used for testing; the `vi`, `describe`, `test`, `it`, etc functions are defined by default in `tsconfig.json` and therefore don't need to be imported from `vitest`
    - Tests must be run from the same directory as the `package.json` file that specifies `vitest` in `devDependencies`
    - Run tests with: `npx vitest run <relative-path-from-workspace-root>`
    - Do NOT run tests from project root - this causes "vitest: command not found" error
    - Tests must be run from inside the correct workspace:
        - Backend tests: `cd src && npx vitest run path/to/test-file` (don't include `src/` in path)
        - UI tests: `cd webview-ui && npx vitest run src/path/to/test-file`
    - Example: For `src/tests/user.test.ts`, run `cd src && npx vitest run tests/user.test.ts` NOT `npx vitest run src/tests/user.test.ts`

2. Lint Rules:

    - Never disable any lint rules without explicit user approval

3. Styling Guidelines:

    - Use Tailwind CSS classes instead of inline style objects for new markup
    - VSCode CSS variables must be added to webview-ui/src/index.css before using them in Tailwind classes
    - Example: `<div className="text-md text-vscode-descriptionForeground mb-2" />` instead of style objects

# 커스터 마이징 원칙 (모든 모드 공통)

## 소스 구조 변경 금지

소스 수정 시 아래 내용을 반드시 숙지한다.
아래 내용에 위배되거나 의사 확인이 필요한 경우 반드시 사용자에게 확인한다.

1. 소스 수정 시 GitHub 오리지널 소스(Roo Code)와 upstream 구조가 깨지지 않도록 한다.
2. 커스텀한 내용은 Roo Code 공식 소스에 반영하지 않는다(PR 안함).
3. 반대로 Roo Code 쪽 공식 소스 변경/추가 시 내 소스에는 반영할 수 있도록 구성한다.
4. Git 커밋, 푸시 로그는 한글로 작성한다.

## 한글화 및 브랜딩 원칙

소스 수정 중 아래 원칙에 따라 한글화/리브랜딩이 안 된 부분이 있으면 사용자에게 확인 요청한다.

1. 어플리케이션 이름은 "Gaea AI Pro+"로 한다.
2. 리브랜딩/한글화 진행 시 코드 레벨은 절대 건드리지 않는다 (코드명, 아이디명, 인덱스, enum, 클래스명, 인터페이스명, 변수명, 상수명, 문자열 참조값, 경로명, 파일명, 디렉토리명).
3. 수정 중 예외가 필요한 경우 반드시 사용자에게 확인 요청한다.
4. 한글화 최우선 원칙은 사용자 UI/UX에 실제로 표시되는 부분에 한정한다 (예외 필요 시 사용자 확인).
5. 직역보다 사용자 의도/맥락을 우선한다.
6. 용어 일관성 유지: 동일 기능은 동일 용어로 통일한다 (예: 워크스페이스, 체크포인트).
7. 명령/상태 문구는 짧고 명확하게 작성한다.
8. 코드/식별자/경로/명령어는 번역하지 않는다.
9. UI 가독성 우선: 길이 과도 증가, 어색한 존댓말/반말 혼용을 피한다.
10. 브랜드 표기 일관성: 제품명/서비스명 표기 규칙을 고정한다.
11. 사용자 노출 텍스트만 변경하고 내부 로직/식별자까지 무리하게 치환하지 않는다.
12. 핵심 자산 무결성 유지: 특히 codicon 경로/폰트(`codicon.ttf`) 훼손 금지.
13. 링크/조직명/리포지토리 경로 변경 시 영향 범위를 점검한다.
14. 변경 후 전면 검색 검증으로 잔존 구표기/혼합표기가 남지 않게 점검한다.
