import test from 'node:test';
import assert from 'node:assert/strict';
import { carryHistory, occurrences, skipWeekend, scheduleStatus, dueTransactions, describeSchedule } from '../src/schedules.js';
import { deleteTransaction, emptyState, load, save } from '../src/store.js';

test('매월 31일은 짧은 달의 마지막 날', () => {
  const s = { id: 's', start: '2026-01-31', frequency: 'monthly', interval: 1, endMode: 'never' };
  assert.deepEqual(occurrences(s, '2026-01-01', '2026-04-30').map(o => o.due), ['2026-01-31', '2026-02-28', '2026-03-31', '2026-04-30']);
});

test('주말 옮기기: 2026-11-28 토요일', () => {
  assert.equal(skipWeekend('2026-11-28', 'before'), '2026-11-27');
  assert.equal(skipWeekend('2026-11-28', 'after'), '2026-11-30');
  assert.equal(skipWeekend('2026-11-29', 'before'), '2026-11-27');
  assert.equal(skipWeekend('2026-11-26', 'after'), '2026-11-26');
});

test('n주마다·횟수 끝·날짜 끝·매년', () => {
  assert.deepEqual(occurrences({ start: '2026-01-01', frequency: 'weekly', interval: 2, endMode: 'count', endCount: 3 }, '2026-01-01', '2026-12-31').map(o => o.due),
    ['2026-01-01', '2026-01-15', '2026-01-29']);
  assert.equal(occurrences({ start: '2026-01-10', frequency: 'monthly', endMode: 'date', endDate: '2026-06-09' }, '2026-01-01', '2027-01-01').length, 5);
  assert.deepEqual(occurrences({ start: '2024-02-29', frequency: 'yearly' }, '2024-01-01', '2026-12-31').map(o => o.due), ['2024-02-29', '2025-02-28', '2026-02-28']);
});

test('상태와 자동 넣기(겹치지 않게)', () => {
  const s = { id: 'rent', name: '월세', payee: '집주인', amount: -500000, account: 'a', category: 'c1', start: '2026-10-25', frequency: 'monthly', autoPost: true };
  assert.equal(scheduleStatus(s, [], '2026-11-26').status, 'missed');
  let n = 0;
  const due = dueTransactions([s], [], '2026-11-26', { makeId: () => 'x' + n++ });
  assert.deepEqual(due.map(t => t.date), ['2026-10-25', '2026-11-25']);
  assert.equal(dueTransactions([s], due, '2026-11-26', { makeId: () => 'y' }).length, 0);
  const st = scheduleStatus(s, due, '2026-11-26');
  assert.equal(st.status, 'scheduled'); assert.equal(st.next.date, '2026-12-25');
  assert.equal(scheduleStatus(s, due, '2026-12-20').status, 'upcoming');
  assert.equal(scheduleStatus(s, due, '2026-12-25').status, 'due');
  assert.equal(scheduleStatus({ ...s, endMode: 'count', endCount: 2 }, due, '2026-11-26').status, 'completed');
  assert.equal(describeSchedule({ ...s, weekend: 'before' }), '매월 25일(주말이면 금요일)');
});

test('시작일이 주말이라 앞으로 당겨져도 첫 회차를 넣는다', () => {
  const s = { id: 'pay', start: '2026-10-10', frequency: 'monthly', weekend: 'before', autoPost: true, amount: 1, account: 'a' };
  assert.deepEqual(occurrences(s, s.start, '2026-11-26').map(o => o.date), ['2026-10-09', '2026-11-10']);
  assert.equal(dueTransactions([s], [], '2026-11-26', { makeId: () => 'x' }).length, 2);
});

const RENT = { id: 'rent', name: '월세', payee: '집주인', amount: -550000, account: 'a', start: '2026-10-25', frequency: 'monthly', interval: 1, endMode: 'never', autoPost: true };
let made = 0;
const post = (s, txs, day) => dueTransactions([s], txs, day, { makeId: () => `m${made++}` });

test('날짜를 고쳐도 이미 넣은 달은 다시 넣지 않는다', () => {
  const txs = post(RENT, [], '2026-11-26');
  assert.equal(txs.length, 2);
  const moved = start => carryHistory(RENT, { ...RENT, start }, txs);
  assert.deepEqual(post(moved('2026-10-20'), txs, '2026-12-24').map(t => t.date), ['2026-12-20'], '25일 → 20일');
  assert.deepEqual(post(moved('2026-10-28'), txs, '2026-12-28').map(t => t.date), ['2026-12-28'], '25일 → 28일');
  assert.deepEqual(post(moved('2026-12-20'), txs, '2026-12-24').map(t => t.date), ['2026-12-20'], '이번 달부터 20일');
  assert.deepEqual(post(moved('2026-09-25'), txs, '2026-11-26').map(t => t.date), ['2026-09-25'], '같은 날짜로 앞을 늘리면 빠진 달만');
  // 고친 뒤 금액만 다시 고쳐도 유지
  const once = moved('2026-10-20');
  assert.equal(carryHistory(once, { ...RENT, start: '2026-10-20', amount: -1 }, txs).skipThrough, once.skipThrough);
  assert.equal(scheduleStatus(once, txs, '2026-11-26').next.date, '2026-12-20');
  // 아직 아무것도 넣지 않은 일정은 그대로 처음부터
  assert.equal(post(carryHistory(RENT, { ...RENT, start: '2026-10-20' }, []), [], '2026-11-26').length, 2);
});

test('매주로 바꾸거나 요일을 옮겨도 지난 회차를 다시 넣지 않는다', () => {
  const txs = post(RENT, [], '2026-11-26');
  const weekly = carryHistory(RENT, { ...RENT, frequency: 'weekly' }, txs);
  assert.ok(post(weekly, txs, '2026-12-10').every(t => t.date > '2026-11-25'));
  const w = { ...RENT, frequency: 'weekly', start: '2026-12-07' }, wt = post(w, [], '2026-12-15');
  assert.deepEqual(post(carryHistory(w, { ...w, start: '2026-12-10' }, wt), wt, '2026-12-24').map(t => t.date), ['2026-12-24']);
});

test('지운 자동 거래는 되살아나지 않고 다음 예정일에서도 빠진다', () => {
  let s = { ...emptyState(), schedules: [RENT], transactions: post(RENT, [], '2026-11-26') };
  s = deleteTransaction(s, s.transactions[1].id);
  const mem = {}; save({ setItem: (k, v) => { mem[k] = v; } }, s); s = load({ getItem: k => mem[k] });
  assert.equal(dueTransactions(s.schedules, s.transactions, '2026-11-26', { makeId: () => 'z' }).length, 0);
  assert.equal(scheduleStatus(s.schedules[0], s.transactions, '2026-11-26').next.date, '2026-12-25');
  assert.deepEqual(carryHistory(s.schedules[0], { ...RENT, amount: -1 }, s.transactions).skipped, ['2026-11-25']);
});
