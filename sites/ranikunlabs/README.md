# ranikunlabs.com 소개 페이지

정적 HTML+CSS 한 장짜리 공개 소개 페이지다. 빌드 과정이 없다. SES 샌드박스 해제 신청의 Website URL로 쓴다.

## Cloudflare Pages 설정

| 항목 | 값 |
|---|---|
| Framework preset | None |
| Build command | (비움) |
| Build output directory | `sites/ranikunlabs` |
| Root directory | (저장소 루트, 비움) |

배포와 DNS 연결은 인프라 담당 세션이 한다. 이 폴더에는 배포 설정을 두지 않는다.

## 파일

| 파일 | 역할 |
|---|---|
| `index.html` | 소개 페이지 본문 |
| `styles.css` | 스타일. 색·글꼴·반경(16/6)·간격은 `tokens/` 정본 복사, focus 반경 4px·최대 폭 960px·배지 간격 2px·breakpoint 720px은 이 페이지 전용 값(제품 랜딩 규칙 1024/720과 별개) |
| `_headers` | Cloudflare Pages 응답 헤더(nosniff, Referrer-Policy, X-Frame-Options, CSP) |

## 로컬 미리보기

저장소 루트에서 실행한다.

```
python3 -m http.server -d sites/ranikunlabs 8080
```

브라우저에서 `http://localhost:8080`을 연다. `_headers`는 로컬 서버에 적용되지 않는다. CSP 동작은 배포 후 확인한다.

## 제약

- 외부 CDN, 웹폰트, 스크립트, 추적 코드를 넣지 않는다. CSP가 인라인 스크립트와 외부 리소스를 막는다.
- 이메일 주소를 넣지 않는다. 연락처는 GitHub 조직 링크만 쓴다.
- 가짜 수치, 고객사, 후기를 넣지 않는다.
