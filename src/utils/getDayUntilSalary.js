// dayOfSalary — например, 10 (10-е число)
export function getDaysUntilSalary(dayOfSalary) {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Обнуляем время, чтобы считать чистые дни

  // Создаем дату зарплаты в текущем месяце
  const thisMonthSalary = new Date(today.getFullYear(), today.getMonth(), dayOfSalary);

  // Если зарплата в этом месяце уже прошла (или сегодня), берем следующий месяц
  let nextSalary;
  if (today >= thisMonthSalary) {
    // Переходим на следующий месяц
    nextSalary = new Date(today.getFullYear(), today.getMonth() + 1, dayOfSalary);
  } else {
    nextSalary = thisMonthSalary;
  }

  // Считаем разницу в миллисекундах и переводим в дни
  const diffTime = nextSalary - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
}