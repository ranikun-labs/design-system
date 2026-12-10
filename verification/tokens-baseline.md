# v1.0.0 토큰 기준선

v1.0.0 스탬프로 `$description` 문구만 바뀌었어(DRAFT → v1.0.0). **값·타입·참조는 rc1·rc2와 같아.** "값 지문"은 모든 `$description`을 뺀 JSON을 키 정렬해 만든 sha256이야. `check.py`가 이 파일로 토큰을 대조해.

| 파일 | rc2 sha256 | v1.0.0 sha256 | 값 지문 (rc2 = v1.0.0) |
|---|---|---|---|
| `tokens/brand.carelog-a.dark.tokens.json` | `37cbda1a6028476c7bdc47cb2ba62ea61feb62faad48d1e18e58e1f9948dab32` | `7017110f8c3f80c097f4432d8a9a2ce88f7617bca6cd51307d6e0f31e62e636c` | `ff864b1f41f047aa316dafd4c84666cb6039ca6111db599ec6314d3b7269235f` |
| `tokens/brand.carelog-a.light.tokens.json` | `6a5f49812e5588122e0312414a2a9445903b85a6d9cc70b495cc76768660dea9` | `3757bf5ea40b6bb9cac390b0ae587bbe7e3e877178989f9056871b0d8dacb556` | `01e1e31928272ad092511580133f82b38de3317960704a8bc8d613a97bd74736` |
| `tokens/brand.carelog-b.dark.tokens.json` | `61de4d6099701d20840d6a770d477a3e500b037c6cea654b44f7e5d0a0d9ca3c` | `1a2baebcdc9f5d5db45733b3aca8fd39ada2267d2d99b40a98d315e80c1292b7` | `e3a51db828e020f6e49abce4e8af1463a699024d262efe65a8bd18254dad4066` |
| `tokens/brand.carelog-b.light.tokens.json` | `ccdd19c60fc65f9659b3e20e092a130ade24054831ed705caab653ae2d786443` | `d29020fdfa19e9b57c980e64a3e5a45ff41ff0097110ac762aa0a1451ccd8848` | `03eea0db6e8778187bb6d0c8e853596daab42753731ba7ff63b03a5ca73042bc` |
| `tokens/brand.finance.dark.tokens.json` | `f8277142706610e8f84fea716044abec03cb621026eb5c30fce89d8aad2168e0` | `bf3114b02743d62b1d2e1d1289a243bf75282cdf570a9e1aa314a58dc18f1267` | `3ee6f6af3a6a7ff8bf301c841123959b28e032fb71c38429b3e8d5b4cc48e67b` |
| `tokens/brand.finance.light.tokens.json` | `cf413cfa13184435422a471a0e1ea03276f1d90864eac1fdb40d1712cb585b65` | `abac0fa286784cbbe69c10719ec281cc7a03fdc954dafa21914154ebf394c325` | `616c31228290d88905b2f66ac7af7478e6032524096a70dd65e3c9380e9b997b` |
| `tokens/density.comfortable.tokens.json` | `2577389c167f91330b46cb5790fd99dc7908a207ba1c0a2eda77ffc636ec770f` | `fa3ef4700f68922b6dd29af76c73da570be62e38731a48c418b6ca62f3d07257` | `d26763aa76a2e4c4714982141fd412831d15510dd4c760005afb90eabf60e993` |
| `tokens/density.compact.tokens.json` | `510dcfe3e8e6786b9bcd9b0255286a90a19ac55878cd909ead142e986f70f624` | `1f1a001f4b6d0657c13f30814455a378be3ea6a33ef3d4d5e234f79cd967fb0b` | `42f9a915a1213485ff5da9bd590e0e4d6730c0e2665d5d2289b11a714d0b571e` |
| `tokens/foundation.tokens.json` | `b7f01676124b437f476cf6105ee1075bfc096ba077a9aca6532740ecdc9d063e` | `08273259ea8265a749d1da468c6336be513a476ff483232a7404a467b1ac3e6c` | `49b6e2fbcb7bf3ab0c69636aebc046e1545482000426b809f00214ed60070ad3` |
| `tokens/semantic.dark.tokens.json` | `a9fcadc6962213dd9c358bd4ff04bc299c06e4cec6a419e017feed0c05e9a05e` | `b7533009a4f62f02d646017540fe8015ebb3589a8cb4f2b7c1c096136b0a0df2` | `dda28741c18640090b9e131e6f13d3ffd2a519119f022530ee4ab41cdcea524d` |
| `tokens/semantic.light.tokens.json` | `a470f4c26b257602a90d0739f992f863fc6b5baba51f1d8a310a5bf95eeea12f` | `e072c0536cbe9d0d9149f04381724ff06777d51244015b2c5136074e2eae1032` | `4a533e9070ed0d064dcff5a1422a2bcde223e253ccf2abb512a853c5fe0ca2c4` |
| `tokens/README.md` | `0d5c26c3ddc4ff86dc40eaedd0f72aa7cb09209380017927a7e087603a47a8e4` | `598627623ec089cba887ea28e709f80c9da2b8de48fd992f89ab9af52a50fd06` | (문서) |

## v1.1.0 갱신 (2026-12-08, RPL-391)

v1.1.0은 `foundation.tokens.json`에 **새 토큰 3개만 더했어**: `motion.duration.short` 120ms, `motion.duration.medium` 200ms, `motion.duration.long` 280ms(`$type: duration`). 기존 토큰의 값·이름은 그대로야. 문구는 최상위 `$description`(버전)과 `shadow.overlay-light`의 `$description`("floating notice" 추가, `docs/rules/motion.md` §6.1)만 바뀌었어.

| 파일 | v1.0.0 sha256 | v1.1.0 sha256 | v1.1.0 값 지문 |
|---|---|---|---|
| `tokens/foundation.tokens.json` | `08273259ea8265a749d1da468c6336be513a476ff483232a7404a467b1ac3e6c` | `7cea38edc8bce350e73d3c9d7d158c491fb83d04cad76c0eb695b19e0610890b` | `dc42a6ec96fb76df1f2e075ae37168e65a27ccb3299176cef2cba1c7f3b7ed05` |
| `tokens/README.md` | `598627623ec089cba887ea28e709f80c9da2b8de48fd992f89ab9af52a50fd06` | `b86cee8062f120dc3990c167d9243e7e9cc62f833cdcd4983b23a270afa3f35c` | (문서) |

- **기존 값 보존 확인:** v1.1.0 `foundation.tokens.json`에서 `motion` 그룹을 빼고 값 지문을 만들면 v1.0.0 값 지문 `49b6e2fb…070ad3`과 같아(이 세션 실행).
- 나머지 10개 토큰 파일은 v1.0.0과 바이트가 같아.
- `preview/tokens.css` `:root`에 `--motion-duration-short|medium|long`을 더했고, `check.py`가 `ms` 값을 대조해.

## RPL-498 갱신 (2026-12-10)

장식 시트 전용 토큰을 더했어: `color.decor.sheet.back|mid|front`(`semantic.light`·`semantic.dark` 각 3개)와 primitive `palette.gray-dark.350`(`#48505a`). 기존 토큰의 값·이름은 그대로야.

- `check.py`는 baseline의 코드 상수 `V1_1_ALLOWED_STRIP`에 고정된 v1.1 추가분(`motion`, `palette.gray-dark.350`, `color.decor.sheet.back|mid|front`)만 빼고(baseline의 `v1_0_0_strip`은 이 허용 목록의 부분집합이며 토큰 파일에 있는 경로여야 하고, 아니면 FAIL) 값 지문을 v1.0.0 지문과 대조해. `line.border`·`surface.control` 등 기존 값이 바뀌면 FAIL해.
- 갱신한 sha256·값 지문은 `tokens-baseline.json`을 봐. `tokens/README.md` sha도 갱신했어.
