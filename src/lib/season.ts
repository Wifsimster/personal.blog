export const HOLIDAY_SEASON = {
  start: { month: 12, day: 15 },
  end: { month: 1, day: 6 }
}

export function isHolidaySeason(date: Date): boolean {
  const today = (date.getMonth() + 1) * 100 + date.getDate()
  const start = HOLIDAY_SEASON.start.month * 100 + HOLIDAY_SEASON.start.day
  const end = HOLIDAY_SEASON.end.month * 100 + HOLIDAY_SEASON.end.day
  return start <= end ? today >= start && today <= end : today >= start || today <= end
}
