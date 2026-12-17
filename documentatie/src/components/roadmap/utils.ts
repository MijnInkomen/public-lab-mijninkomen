export function maandenVanTertiaal(tertiaal: number) {
  const start = new Temporal.PlainDate(2026, 1 + 4 * (tertiaal - 1), 1).toLocaleString("nl", {month: "long"});
  const end = new Temporal.PlainDate(2026, 4 * tertiaal, 1).toLocaleString("nl", {month: "long"});
  return [start, end];
}

export function progressieTranslator(progressie: string) {
  switch (progressie) {
    case "ON_TRACK":
      return "Op schema";

    case "AT_RISK_TAME":
      return "Risico";

    case "AT_RISK_DEPENDENCEIS":
      return "Risico door afhankelijkheden";

    case "AT_RISK_DANGEROUS":
      return "Groot Risisco";

    default:
      return "Status niet gevonden";
  }
}