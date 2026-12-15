import { Button, Heading, PreHeading } from "@utrecht/component-library-react";
import type { epicType } from "./RoadmapBacklog";
import { Badge } from "../home/Badge";
import type { MutableRefObject } from "react";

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
            {epic.gebruikers && (
              <>
                <dt>Gebruikers</dt>
                <dd>{epic.gebruikers.join(", ")}</dd>
              </>
            )}
            <dt>Onderdelen</dt>
            <dd>{epic.onderdelen.join(", ")}</dd>
            <dt>Tertialen</dt>
            <dd>{epic.tertialen.length !== 0 ? epic.tertialen.join(", ") : "Moet nog bepaald worden"}</dd>
          </dl>
          <Heading level={5}>Toelichting</Heading>
          <p>{epic.description}</p>
        </>
      )}
      <Button onClick={() => closer()}>Sluiten</Button>
    </section>
  );
}