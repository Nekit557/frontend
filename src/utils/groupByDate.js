export function groupByDate(transactions) {
  const map = {}                                   // { '2026-12-08': [операции], ... }

  for (const t of transactions) {
    if (!map[t.date]) map[t.date] = []             // для новой даты создаём пустой массив
    map[t.date].push(t)                            // кладём операцию в её день
  }

  return Object.entries(map)                       // [['2026-12-08', [...]], ['2026-12-07', [...]]]
    .sort(([a], [b]) => b.localeCompare(a))        // новые даты сверху
    .map(([date, items]) => ({
      date,
      items,
      total: items.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0),
    }))
}