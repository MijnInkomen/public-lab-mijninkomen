import { Button, Heading, PreHeading } from "@utrecht/component-library-react";
import type { epicType } from "./RoadmapBacklog";
import { Badge } from "../home/Badge";
import type { MutableRefObject } from "react";
import { maandenVanTertiaal } from "./utils";

type props = {
  epic: epicType,
  innerRef: MutableRefObject<HTMLElement | null>,
  closer: () => void,
};
export function TijdlijnEpicCard({ epic, innerRef, closer }: props) {
  
  return (
    <section ref={innerRef} className="mijninkomen-section mijninkomen-tijdlijn-epic__info">
      <PreHeading>{epic.code}</PreHeading>
      <Heading level={4}>{epic.title}</Heading>
      {!epic.description && (
        <>
          <Heading level={5}>Toelichting</Heading>
          <p>Deze epic moet nog geformuleerd worden door het team</p>
        </>
      )}
      {epic.description && (
        <>
          <dl className="mijninkomen-tijdlijn-epic__info-details-list">
            <dt>Status</dt>
            <dd><Badge soort="status">{epic.status}</Badge></dd>
            {epic.owners && (
              <>
                <dt>Gebruikers</dt>
                <dd>{epic.owners.join(", ")}</dd>
              </>
            )}
            {epic.subjects && (
                <>
                    <dt>Onderdelen</dt>
                    <dd>{epic.subjects.join(", ")}</dd>
                </>
            )}
            {epic.periods && (
              <>
                <dt>Wanneer</dt>
                <dd>
                  {
                    epic.periods.length === 0 ? "Moet nog bepaald worden" :
                    epic.periods.map((periode => {
                      const [tertiaal, jaar] = periode.split(" ");
                      const nummer = parseInt(tertiaal.at(-1) || "-1");
                      console.log(nummer)
                      if (isNaN(nummer) || !(1 <= nummer && nummer <= 3)) {
                        return "";
                      }

                      const [start, end] = maandenVanTertiaal(nummer);
                      return `${periode} (${start} - ${end} ${jaar})`;
                    })).join(", ")
                  }
                </dd>
              </>
            )}
            {epic.storyPoints && (
              <>
                <dt>Story Points</dt>
                <dd>{epic.storyPoints}</dd>
              </>
            )}
            {epic.release && (
              <>
                <dt>Release</dt>
                <dd>{epic.release}</dd>
              </>
            )}
          </dl>
          <Heading level={5}>Toelichting</Heading>
          <p>{epic.description}</p>
          {epic.features.length !== 0 && (
            <section>
              <Heading level={5}>Features:</Heading>
              <ul>
                {epic.features.map((feature) => (
                  <li key={feature.title} className={feature.isOpen ? "mijninkomen-roadmap-feature__completed" : ""}>
                    {feature.title} {feature.isOpen && " ✓"}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
      <Button onClick={() => closer()}>Sluiten</Button>
    </section>
  );
}