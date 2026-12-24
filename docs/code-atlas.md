# envelope-budget · 코드와 운영 흐름

[README](../README.md) · [SVG](./code-atlas.svg) · [Git `e4b82b19f6`](https://github.com/33modeling/envelope-budget/tree/e4b82b19f6ff43820930b3c241b6d8be76550ff3)

대상 파일 17개 중 17개를 선택했습니다. 실행 기록은 수집하지 않습니다. 경로와 줄 번호를 누르면 분석한 버전으로 이동합니다.

![envelope-budget · 유지보수 점검](./code-atlas.svg)

## 01 · 데이터가 드나드는 지점

각 단계에서 찾은 독립적인 코드 위치입니다. 같은 데이터가 모든 지점을 통과하는지는 호출부에서 확인하세요.

- **입력** · `input` [`src/main.js:85`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L85)
- **처리** · `formatWon` [`src/main.js:16`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L16) · `decodeBytes` [`src/csv.js:6`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/csv.js#L6)
- **저장** · `localStorage` [`src/main.js:12`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L12) · `setItem` [`src/store.js:43`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js#L43)
- **출력** · `render` [`src/main.js:25`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L25)

## 02 · 주요 호출 순서

[`src/main.js:34`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L34) · `postDueSchedules` · 함수 호출식

1. [`dueTransactions:35`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L35)
2. [`today:35`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L35)
3. [`addTransaction:38`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L38)
4. [`save:39`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L39)
5. [`setTimeout:40`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L40)

소스에 나타난 순서입니다. 분기, 중첩 호출, 비동기 처리에 따라 실행 순서는 달라집니다.

## 03 · 변경 영향

파일을 바꾸기 전에 직접 참조하는 코드와 역방향으로 연결된 테스트를 확인하세요. 합계에는 간접 참조도 들어갑니다.

- **[`src/months.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/months.js)** · 영향 후보 11 · [`src/budget.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js), [`src/csv.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/csv.js), [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js), [`src/report.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/report.js) …
  - 관련 테스트 · [`test/budget.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/budget.test.js), [`test/csv.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js), [`test/schedules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js) …
- **[`src/rules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/rules.js)** · 영향 후보 8 · [`src/csv.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/csv.js), [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js), [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js), [`test/rules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/rules.test.js)
  - 관련 테스트 · [`test/csv.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js), [`test/rules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/rules.test.js), [`test/schedules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js) …
- **[`src/budget.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js)** · 영향 후보 5 · [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js), [`src/report.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/report.js), [`test/budget.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/budget.test.js), [`test/store-report.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js)
  - 관련 테스트 · [`test/budget.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/budget.test.js), [`test/store-report.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js)
- **[`src/money.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/money.js)** · 영향 후보 4 · [`src/csv.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/csv.js), [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js), [`test/csv.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js)
  - 관련 테스트 · [`test/csv.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js)
- **[`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)** · 영향 후보 4 · [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js), [`test/schedules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js), [`test/store-report.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js)
  - 관련 테스트 · [`test/schedules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js), [`test/store-report.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js)

## 04 · 구성 요소와 경계

[구조도](./code-structure.svg)에서 모듈과 선언 위치를 확인할 수 있습니다.

- **화면** · `button` [`src/main.js:59`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L59) · `body` [`index.html:11`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/index.html#L11)
- **데이터 저장** · `localStorage` [`src/main.js:12`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L12)

- [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js) → 가져옴 [`src/budget.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js) · 가져옴 [`src/schedules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/schedules.js) · 가져옴 [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)
- [`index.html`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/index.html) → 불러옴 [`src/main.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js)
- [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js) → 가져옴 [`src/rules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/rules.js) · 가져옴 [`src/months.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/months.js)
- [`txView:109`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L109) → 호출식 [`won:16`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L16) · 호출식 [`esc:15`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L15) · 호출식 [`accName:44`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L44)

## 05 · 다른 저장소와의 연결

검사한 코드·설정과 README에서 표시할 직접 참조를 찾지 못했습니다.

## 06 · 저장 구조와 관계

분석 범위에서 CREATE TABLE 선언을 찾지 못했습니다. 외부 DB나 ORM이 있을 수 있습니다.

- **데이터 저장** · `localStorage` [`src/main.js:12`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L12)
- **저장** · `localStorage` [`src/main.js:12`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L12) · `setItem` [`src/store.js:43`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js#L43)

## 07 · 빌드와 배포

파일별 선언 순서입니다. 배포 성공 여부는 원격 실행 기록으로 확인하세요.

- [`package.json`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/package.json) · [`npm run dev:9`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/package.json#L9) → [`npm run build:10`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/package.json#L10) → [`npm run preview:11`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/package.json#L11) → [`npm run test:12`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/package.json#L12)

## 08 · 문서 갱신

소유자 PC의 갱신기가 기본 브랜치의 새 커밋을 확인하고 입력이 달라졌을 때 이 문서와 그림을 다시 만듭니다. 관리 영역을 직접 고치거나 브랜치가 바뀌면 자동 반영을 중단합니다.

## 09 · 테스트 근거

테스트 파일 후보 5개 · 테스트에서 직접 참조한 파일 7개. 이 수치는 실행 통과율이나 코드 커버리지를 나타내지 않습니다.

루트 또는 coverage 폴더에 사용할 수 있는 coverage-summary.json이 없어 줄 커버리지는 미확인입니다.

[`test/budget.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/budget.test.js), [`test/csv.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js), [`test/rules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/rules.test.js), [`test/schedules.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/schedules.test.js), [`test/store-report.test.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js)

- [`test/csv.test.js:3`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js#L3) → [`src/csv.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/csv.js)
- [`test/csv.test.js:4`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/csv.test.js#L4) → [`src/money.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/money.js)
- [`test/rules.test.js:3`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/rules.test.js#L3) → [`src/rules.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/rules.js)
- [`test/budget.test.js:3`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/budget.test.js#L3) → [`src/budget.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js)
- [`test/store-report.test.js:3`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js#L3) → [`src/store.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js)
- [`test/store-report.test.js:4`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/test/store-report.test.js#L4) → [`src/report.js`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/report.js)

## 10 · 유지보수 점검

순환 참조 그룹 0개 · 1 KiB 이상 동일 파일 그룹 0개. 정적 참조와 Git 파일 내용을 기준으로 확인했습니다.

Python과 JS·TS의 이름 있는 함수 100개 중 80줄 초과 0개, 분기 지표 15 초과 6개입니다. 지표는 1에 조건식, 반복, 예외 분기와 논리식 등을 더한 검토용 수치입니다.

- 길이 · [`computeMonth:36`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js#L36) (35) · [`budgetView:63`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/main.js#L63) (29) · [`sampleState:109`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/store.js#L109) (28)
- 분기 지표 · [`computeMonth:36`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/budget.js#L36) (18) · [`parseWon:15`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/money.js#L15) (18) · [`monthReport:5`](https://github.com/33modeling/envelope-budget/blob/e4b82b19f6ff43820930b3c241b6d8be76550ff3/src/report.js#L5) (18)
