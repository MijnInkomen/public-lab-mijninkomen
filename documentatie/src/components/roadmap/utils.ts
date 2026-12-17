export function maandenVanTertiaal(tertiaal: number) {
  const start = new Temporal.PlainDate(2026, 1 + 4 * (tertiaal - 1), 1).toLocaleString("nl", {month: "long"});
  const end = new Temporal.PlainDate(2026, 4 * tertiaal, 1).toLocaleString("nl", {month: "long"});
  return [start, end];
}