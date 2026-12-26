// 거래 목록에 보이는 계좌 간 옮기기는 입출금 양쪽에 잡힐 수 있어 합계에서 뺀다.
export function cashFlow(entries) {
  let income = 0, expense = 0, transfers = 0;
  for (const row of entries) {
    if (row.transferId) transfers++;
    else if (row.amount < 0) expense -= row.amount;
    else income += row.amount;
  }
  return { income, expense, net: income - expense, transfers };
}
