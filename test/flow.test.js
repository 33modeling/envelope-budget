import test from 'node:test';
import assert from 'node:assert/strict';
import { cashFlow } from '../src/flow.js';

test('첫 400건 밖의 거래까지 합산하며 계좌 간 옮기기는 양쪽 모두 뺀다', () => {
  const expenses = Array.from({ length:401 }, () => ({ amount:-100 }));
  const rows = [...expenses,{amount:50000},{amount:-5000,transferId:'b'},{amount:5000,transferId:'a'}];
  assert.deepEqual(cashFlow(rows),{income:50000,expense:40100,net:9900,transfers:2});
  assert.deepEqual(cashFlow(rows.slice(-1)),{income:0,expense:0,net:0,transfers:1});
  assert.equal(cashFlow([]).net,0);
});
