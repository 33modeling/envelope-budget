# 봉투 가계부 (envelope-budget)

> **에이전트 작업 안내** · 수정 전 [AGENTS.md](./AGENTS.md)를 먼저 읽고 작업할 하위 폴더의 지침도 확인하세요. 자동으로 읽지 않는 도구에서는 첫 요청에 `저장소 루트의 AGENTS.md와 작업 경로의 하위 지침을 먼저 읽고 진행해.`를 덧붙이세요.

달마다 돈을 봉투(분류)에 나눠 담는 한국어 가계부 웹앱. 휴대폰 화면 기준, 서버 없이 브라우저에만 저장한다.

<!-- code-structure:begin -->
## 코드 구조

[**데이터 흐름 · 변경 영향 · 테스트 · 유지보수 보기 →**](./docs/code-atlas.md)

![envelope-budget · 코드 구조](./docs/code-structure.svg)

[원본 SVG](./docs/code-structure.svg) · [분석 기준 `e4b82b19f6`](https://github.com/33modeling/envelope-budget/tree/e4b82b19f6ff43820930b3c241b6d8be76550ff3)

<details>
<summary>그림에 표시한 경로와 근거</summary>

- [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js)
  - [L2](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L2) 가져옴 → [`src/budget.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js)
  - [L6](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L6) 가져옴 → [`src/schedules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/schedules.js)
  - [L9](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L9) 가져옴 → [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)
- [`index.html`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/index.html)
  - [L17](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/index.html#L17) 불러옴 → [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js)
- [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)
  - [L2](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js#L2) 가져옴 → [`src/rules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/rules.js)
  - [L3](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js#L3) 가져옴 → [`src/months.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/months.js)
- [`src/main.js:109`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L109) · [`txView`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L109)
  - [L111](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L111) 호출식 → [`won`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L16)
  - [L114](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L114) 호출식 → [`esc`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L15)
  - [L124](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L124) 호출식 → [`accName`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L44)

같이 읽을 테스트

- [`test/schedules.test.js:4`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js#L4) → [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)
- [`test/store-report.test.js:3`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js#L3) → [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)

[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) · [AGENTS.md](./AGENTS.md)

표시한 버전에서 확인한 경로만 발췌했습니다. 실행 순서와 조건별 분기는 해당 줄에서 확인하세요.

</details>
<!-- code-structure:end -->

## 기능

- **봉투식 예산**: 수입은 '배정할 돈'이 되고, 봉투마다 배정한다. 남은 돈은 다음 달로 넘어가고, 초과한 봉투는 빨갛게 보인다. 초과액은 봉투마다 '다음 달 이 봉투로 넘기기'(빚으로 이월) 또는 '다음 달 배정할 돈에서 빼기' 가운데 고른다. 봉투 사이 옮기기, 초과 메우기, 다음 달로 미루기, 지난달 복사, 3개월 평균 배정.
- **계좌와 거래**: 통장·카드·현금 계좌, 시작 잔액, 지출·수입·계좌 옮기기, 찾기, 미분류 모아 보기.
- **반복 거래**: 매일·매주·매월·매년(n마다), 횟수·날짜로 끝내기, 주말이면 금요일/월요일로, 날짜가 되면 자동으로 넣기, 놓침·오늘·곧 표시, 다가올 30일.
- **자동 분류 규칙**: 가게 이름이 같음·로 시작·을 포함 → 분류, 이름 바꾸기, 금액 범위. 구체적인 규칙이 이긴다. 같은 가게를 최근 5번 중 3번 같은 분류로 고르면 규칙을 배운다.
- **월 보고**: 수입·지출·남김, 분류별 지출(비율, 배정 넘김 표시), 묶음별, 최근 6달.
- **CSV**: 은행·카드사 CSV 가져오기(UTF-8·EUC-KR·UTF-16, 열 고르기, 출금/입금 열, 카드식 양수 지출, 겹친 거래 건너뛰기, 규칙 적용), 거래 CSV 내보내기(엑셀 수식 막기), JSON 백업·되살리기.
- 금액은 원화 정수. `12,000`, `1.2만`, `3만 2천`처럼 넣을 수 있다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm test         # node --test
npm run build    # dist/
```

## 참고

동작 방식은 [Actual Budget](https://github.com/actualbudget/actual)(MIT)을 REA로 정적 분석해 참고했고, 코드는 새로 작성했다. 분석 기록은 [docs/rea/actual-analysis.md](docs/rea/actual-analysis.md).

MIT 라이선스.
