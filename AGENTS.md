> **작업 순서** · 이 문서와 [프로젝트 안내](./README.md)를 먼저 읽는다. 수정할 파일까지 경로를 따라 하위 지침을 확인하고, 기존 변경 사항과 이번 작업의 검증 범위를 구분한다.

<!-- repo-navigation:begin -->
# 에이전트 작업 가이드 · envelope-budget

봉투 가계부 (envelope-budget) — 달마다 돈을 봉투(분류)에 나눠 담는 한국어 가계부 웹앱. 휴대폰 화면 기준, 서버 없이 브라우저에만 저장한다.

- 작업 전 읽을 문서 · `README.md`, `docs/ARCHITECTURE.md`.

## 변경 지점 찾기

- 환경·빌드 설정 · `package.json`. 버전과 작업 디렉터리를 확인하고 기존 잠금 파일을 유지한다.
- 진입 후보 — `src/main.js` · `render`, `syncTxForm`, `download`, `esc` · `localStorage`, `URL.createObjectURL`
- 화면 구성 — `index.html` · `main`, `nav`, `dialog`, `dialogBody`
- 상태·저장 — `src/store.js` · `validState`, `load`, `save`, `updateTransaction` · `localStorage`
- `src/csv.js` · `parseDate`, `decodeBytes`, `parseCSV`, `detectDelimiter`
- `src/money.js` · `parseWon`, `formatWon`
- 핵심 로직 — `src/rules.js` · `ruleScore`, `normalizeName`, `rankRules`, `ruleMatches`
- `src/budget.js` · `withAssigned`, `monthlyActivity`, `computeMonth`, `firstMonth`
- 화면 구성 — `src/styles.css` · `env`, `top`, `card`, `pad`

## 함께 추적할 참조

- `src/main.js`에서 참조하는 경로 · `src/styles.css`, `src/budget.js`, `src/money.js`, `src/months.js`.
- `index.html`에서 참조하는 경로 · `src/main.js`.
- `src/store.js`에서 참조하는 경로 · `src/rules.js`, `src/months.js`.
- `src/csv.js`에서 참조하는 경로 · `src/months.js`, `src/money.js`, `src/rules.js`.
- 이름이나 형식을 바꾸기 전에 참조 측의 기본값과 경로 해석을 확인한다. 직접 적힌 참조만으로 동적 로딩이나 모든 호출 관계가 드러나지는 않는다.

## 작업 순서와 회귀 기준

- `src/main.js` · `txForm` 정의 부근의 `categoryOptions`, `openDialog`, `syncTxForm` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/store.js` · `sampleState` 정의 부근의 `emptyState`, `addAccount`, `addTransaction` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/csv.js` · `rowsToTransactions` 정의 부근의 `parseDate` 호출을 대조한다. 입력 가공과 결과 반영 중 어느 단계에서 값이 달라지는지 나눠 본다.
- `src/main.js` · `click`, `change`, `input`, `submit` 이벤트 등록 지점을 찾는다. 동일 동작에서 핸들러가 두 번 불리거나 화면 전환 후 남는지 확인한다.
- 대표 입력 한 건으로 변경 전 결과를 남긴다. 정상 입력과 빈 값, 경계값을 비교한다. 성공 후 같은 동작을 다시 수행했을 때 이전 결과와 상태가 섞이지 않는지 확인한다.
- 모바일 세로 화면과 넓은 화면에서 긴 제목, 키보드 포커스, 뒤로 이동과 다시 열기를 확인한다. 표시만 바꾼 경우 저장 형식과 원본 값이 유지되는지 대조한다.
- `src/main.js` · 빈 저장소와 이전 버전 데이터로 각각 시작한다. 읽기 실패가 정상 데이터 덮어쓰기로 이어지지 않는지 확인한다.

## 검증과 인계

- `test/store-report.test.js`에서 `src/store.js`, `src/budget.js` 참조를 확인한다. 검토할 사례 · `계좌 시작 잔액은 수입, 옮기기는 두 계좌에 짝으로`, `넣을 때 규칙 적용, 분류를 고치면 규칙을 배운다`.
- `test/csv.test.js`에서 `src/csv.js`, `src/money.js` 참조를 확인한다. 검토할 사례 · `따옴표·쉼표·줄바꿈·BOM`, `날짜·금액 읽기`.
- `test/rules.test.js`에서 `src/rules.js` 참조를 확인한다. 검토할 사례 · `구체적인 규칙이 나중에 적용돼 이긴다`, `대소문자·공백 무시, 이름 바꾸기, 금액 조건`.
- 기존 의존성 환경에서 `package.json`의 실행 내용을 확인한다. 변경 범위에 맞춰 `npm test` → `npm run build` 순으로 선택한다.
- 검사 후보 · `test/store-report.test.js`.
- 검사 후보 · `test/csv.test.js`.
- 검사 후보 · `test/rules.test.js`.
- 검사 후보 · `test/budget.test.js` — `base`.
- 좁은 범위로 재현할 때는 테스트의 사전 조건과 외부 의존성을 먼저 읽고 `node --test test/store-report.test.js`, `node --test test/csv.test.js` 중 해당하는 명령을 선택한다.
- 작업 전후 `git status --short`로 기존 변경을 구분한다. `git diff --cached --check`와 `git diff --cached --stat`으로 커밋 범위를 확인한다. 실행한 검사와 미실행 사유를 구분하고 인증값과 개인 자료는 제외한다.
<!-- repo-navigation:end -->
