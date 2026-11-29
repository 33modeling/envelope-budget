# envelope-budget 소프트웨어 설계

한국어 봉투식 가계부 웹앱: 월별 배정·이월·반복 거래·자동 분류·월 보고·CSV

브라우저 진입 파일은 `index.html`입니다.

### 실행과 구성

`index.html`, `src/main.js`, `package.json`, `vite.config.js`, `src/budget.js`, `src/csv.js`, `src/money.js`, `src/months.js`

### 모듈 연결

| 호출 또는 재노출 모듈 | 참조하는 로컬 모듈 |
|---|---|
| `src/main.js` | `src/styles.css`, `src/budget.js`, `src/money.js`, `src/months.js`, `src/rules.js`, `src/schedules.js`, `src/csv.js`, `src/report.js`, `src/store.js` |
| `src/budget.js` | `src/months.js` |
| `src/csv.js` | `src/months.js`, `src/money.js`, `src/rules.js` |
| `src/report.js` | `src/budget.js`, `src/months.js` |

### 코드에서 찾을 수 있는 동작

| 구현 위치 | 함수 또는 타입 |
|---|---|
| `src/main.js` | `commit`, `toast`, `postDueSchedules`, `categoryOptions`, `budgetView` |
| `src/budget.js` | `firstMonth`, `monthlyActivity`, `computeMonth`, `withAssigned`, `setAssigned` |
| `src/csv.js` | `decodeBytes`, `detectDelimiter`, `parseCSV`, `parseDate`, `guessColumns` |
| `src/money.js` | `formatWon`, `parseWon` |
| `src/months.js` | `monthOf`, `addMonths`, `monthRange`, `daysInMonth`, `toDate` |
| `src/report.js` | `monthReport`, `trend` |

### 변경 검증

프로젝트가 제공하는 명령은 `npm run build`, `npm test`입니다.
관련 검사는 `test/budget.test.js`, `test/csv.test.js`, `test/rules.test.js`, `test/schedules.test.js`, `test/store-report.test.js`에서 확인할 수 있습니다.

### 요청과 상태 변경

- `src/main.js` — 처리하는 이벤트는 `click`, `change`, `input`, `submit`입니다.

### 구성요소 간 처리 흐름

- `src/main.js:441` · `importCsv` → {`toast`, `commit`} / 호출 경계 `commit`
- `src/main.js:63` · `budgetView` → {`monthBar`, `won`, `groupsOf`, `esc`}
- `src/budget.js:36` · `computeMonth` → {`firstMonth`, `monthlyActivity`}
- `src/budget.js:98` · `coverOverspending` → {`computeMonth`, `moveMoney`}

### 테스트로 고정한 동작

- 수입은 배정할 돈, 배정하면 줄어든다 (`test/budget.test.js`)
- 남은 돈은 다음 달로 넘어가고, 배정할 돈도 이어진다 (`test/budget.test.js`)
- 따옴표·쉼표·줄바꿈·BOM (`test/csv.test.js`)
- 날짜·금액 읽기 (`test/csv.test.js`)

검토 기준 커밋은 `a356dccdad9e552ecfa38ec530a32a4d87f34a63`입니다.
