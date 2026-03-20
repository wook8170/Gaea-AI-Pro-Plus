---
description: 서버(Remote) 푸시 로그 및 커밋 내역을 확인합니다.
---

이 워크플로우는 원격 저장소(`origin/main`)에 반영된 최근 커밋 내역을 확인합니다.

1. 원격 로그 확인

```bash
git fetch origin && git log -n 10 origin/main --pretty=format:"| %h | %ad | %s | %an |" --date=short | sed '1i\
| Hash | Date | Message | Author |\
|------|------|---------|--------|'
```

> [!NOTE]
> 기본 브랜치가 `main`이 아닌 경우 명령어를 수정하여 사용하세요.
