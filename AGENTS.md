<!-- repo-navigation:begin -->
# envelope-budget 작업 지침

봉투 가계부 (envelope-budget) — 달마다 돈을 봉투(분류)에 나눠 담는 한국어 가계부 웹앱. 휴대폰 화면 기준, 서버 없이 브라우저에만 저장한다.

먼저 `README.md`를 읽는다. 더 필요하면 `docs/ARCHITECTURE.md`(설계와 모듈 연결), `docs/code-atlas.md`(데이터 흐름과 바꿀 때 영향받는 곳)를 본다. 고칠 파일이 있는 폴더에 `AGENTS.md`가 따로 있으면 그 규칙을 먼저 따른다.

## 명령

저장소 맨 위 폴더에서 실행한다.

```bash
npm ci         # 의존성 설치, `node_modules`가 없을 때만
npm test       # node --test test/*.test.js
npm run build  # vite build
```

서버를 띄우는 명령(`npm run dev`, `npm run preview`)은 사용자가 시켰을 때만 쓴다.

## 고치는 곳

- `src/main.js`: 시작 파일
- `index.html`: 화면과 스타일
- `src/store.js`: 상태·저장
- `src/rules.js`: 계산과 규칙
- `src/styles.css`: 화면과 스타일
- `src/csv.js`: 주요 함수 `rowsToTransactions`, `parseDate`
- `src/money.js`: 주요 함수 `parseWon`, `formatWon`
- `src/budget.js`: 주요 함수 `withAssigned`, `monthlyActivity`, `computeMonth`
- `test/`: 검사. 동작을 바꾸면 그 동작을 확인하는 검사도 함께 고친다.
- `dist/`는 `npm run build`가 만들며 저장소에 넣지 않는다.

## 일하는 규칙

- 질문에는 답만 한다. 고치라는 말이 있을 때 고치고, 시킨 범위만 바꾼다.
- 시작할 때 `git status --short`를 본다. 내가 바꾸지 않은 변경은 그대로 두고, 내 파일만 골라 커밋한다.
- 파일 이름, 명령, 숫자는 기억이 아니라 파일을 열어 확인하고 쓴다. 확인하지 못한 것은 확인하지 못했다고 적는다.
- 비밀번호, 토큰, 개인 자료는 커밋과 출력에 넣지 않는다. 커밋 문구와 파일에 AI 도구 이름이나 서명을 넣지 않는다.

## 끝내는 기준

1. 바꾼 뒤 `npm test`, `npm run build` 중 바꾼 부분에 해당하는 것을 실행했고 모두 통과했다. 실패하면 출력 그대로 보고하고 원인을 고친다.
2. 화면을 바꿨으면 폭 390px과 1280px에서 글자 넘침, 가로 스크롤, 콘솔 오류가 없는지 봤다.
3. 커밋하고 push한 뒤 `git ls-remote origin HEAD`가 내 커밋과 같은지 확인했다.
4. 보고에 바뀐 점, 실행한 명령과 결과, 하지 못한 확인을 적었다.
<!-- repo-navigation:end -->

<!-- guide-maintenance:begin -->
## 작업 지침을 갱신할 때

- 화면과 동작을 연결하는 지점을 확인한다. 대표 항목을 열고 원래 목록으로 돌아왔을 때 선택 상태와 뒤로 가기가 의도한 대로 동작하는지 검사한다. (`index.html`, `src/main.js`, `test/csv.test.js`)
- `package.json`을 바꾸면 `npm test`의 실행 조건과 통과 기준을 확인한다. 원본과 생성물의 위치, 검증 명령, 배포 절차가 달라지면 이 문서도 고친다.
- 디자인 시안을 적용할 때는 해당 `DESIGN.md`를 참고하고 시안 이름, 적용 화면, 휴대폰과 태블릿에서 확인할 동작을 여기에 적는다.
- 새 저장소를 만들면 그 코드와 설정을 조사해 첫 커밋에 루트 `AGENTS.md`를 포함한다. 목적, 편집 원본과 생성물, 검증한 명령과 통과 기준, 해당하는 배포 절차를 적고 첫 푸시 후 원격 파일을 확인한다.
<!-- guide-maintenance:end -->

<!-- local-model:begin -->
## 로컬 모델에 맡겨 볼 일

새 PC에서 Muse Glimmer 30B나 Qwen4-35B-A3B 같은 로컬 모델로 작업할 때 이 목록에서 고른다. 두 모델은 글과 이미지를 읽고 글만 쓴다. 이 저장소에서 돌려 본 기록은 아직 없으니(2026-12-29) 한 번에 한 가지만 맡기고, 위 규칙과 검사로 결과를 확인한다.

- `src/budget.js`의 `computeMonth`에서 초과한 봉투를 두 달 이상 이월할 때의 잔액 시험을 `test/budget.test.js`에 추가
- `src/schedules.js`의 `skipWeekend`에서 말일 반복 거래가 주말과 겹칠 때 달이 바뀌는 버그 찾기
- `src/money.js`의 `parseWon`에 억 단위, 띄어 쓴 `3만 2천`, 빈칸, 앞에 `-`가 붙은 값을 넣는 시험 작성
- `src/csv.js`의 `guessColumns`가 카드사 머리글을 잘못 고르는 가상 CSV 사례 만들기와 수정
- `src/rules.js`의 `rankRules`에서 점수가 같은 규칙 둘이 id 순서로 정해지는지 `test/rules.test.js`에 시험 추가
- `src/csv.js`의 `toCSV`에서 엑셀 수식으로 시작하는 메모를 막는 처리의 빠진 기호 찾기
- 월 보고 화면 캡처를 읽고 `src/styles.css`에서 긴 분류 이름과 금액이 겹치는 곳 수정

로컬 모델만으로 안 되는 일:

- 실제 휴대폰 브라우저에서 봉투 옮기기와 자동 입력 확인
- 실제 은행·카드사 CSV로 가져오기 확인
<!-- local-model:end -->
