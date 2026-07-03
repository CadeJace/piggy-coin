// 日期工具
// 格式化为 YYYY-MM-DD（本地时区）
export function formatDate(d: Date | number): string {
  const date = typeof d === "number" ? new Date(d) : d;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayStr(): string {
  return formatDate(new Date());
}

// 格式化为 HH:mm
export function formatTime(ts: number): string {
  const d = new Date(ts);
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

// 友好日期：今天/昨天/前天 或 MM-DD
export function friendlyDate(dateStr: string): string {
  const today = todayStr();
  if (dateStr === today) return "今天";
  const d = new Date(dateStr);
  const t = new Date();
  t.setDate(t.getDate() - 1);
  if (formatDate(t) === dateStr) return "昨天";
  t.setDate(t.getDate() - 1);
  if (formatDate(t) === dateStr) return "前天";
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${m}-${day}`;
}

// 本周（周一起算）日期范围
export function getWeekRange(d = new Date()): { start: string; end: string } {
  const date = new Date(d);
  const day = date.getDay() || 7; // 周日=7
  const monday = new Date(date);
  monday.setDate(date.getDate() - day + 1);
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: formatDate(monday), end: formatDate(sunday) };
}

// 本月日期范围
export function getMonthRange(d = new Date()): { start: string; end: string } {
  const date = new Date(d);
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  return { start: formatDate(first), end: formatDate(last) };
}

// 判断日期字符串是否在范围内（含端点）
export function inRange(dateStr: string, range: { start: string; end: string }): boolean {
  return dateStr >= range.start && dateStr <= range.end;
}
