/** Чистые форматтеры: их импортируют и клиентские компоненты, поэтому без серверных зависимостей. */
export function formatReach(reach: number): string {
  return new Intl.NumberFormat('ru-RU').format(reach);
}
