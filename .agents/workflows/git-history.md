---
description: 로컬 커밋 로그를 표(Table) 형식으로 확인합니다.
---

이 워크플로우는 최근의 로컬 커밋 내역을 이해하기 쉬운 표 형태로 출력합니다.

1. 커밋 로그 확인

```bash
git log -n 10 --pretty=format:"| %h | %ad | %s | %an |" --date=short | sed '1i\
| Hash | Date | Message | Author |\
|------|------|---------|--------|'
```

> [!TIP]
> 더 많은 로그를 보려면 `-n 10` 부분을 수정하세요. (예: `-n 20`)
