import { PreHeading, Heading, UnorderedList, UnorderedListItem } from "@utrecht/component-library-react";
import { Badge } from "@site/packages/mijninkomen/components/Badge";
import type { epicType } from "./RoadmapBacklog";
import { useRef, useState } from "react";
import { progressieTranslator } from "./utils";

export function BacklogItem({ epic }: {epic: epicType}) {
  const [opened, setOpened] = useState(false);
  const progessieClass = useRef(
    `mijninkomen-backlog-item-progressie__${epic.progression?.name ?? "NONE"}`
  );

  return (
    <section key={epic.code} className={`mijninkomen-backlog-item mijninkomen-section ${progessieClass.current}`}>
      <button onClick={() => setOpened(!opened)} className="mijninkomen-backlog-item__button">
        <PreHeading>{epic.code}</PreHeading>
        <Heading level={4}>{epic.title}</Heading>
      </button>
      <div className="mijninkomen-backlog-item__labels">
        { epic.periods && epic.periods.map((tertiaal) => (
          <Badge soort="status" key={tertiaal}>{tertiaal}</Badge>
        ))}
        {epic.progression?.name && (
          <Badge soort="status">
            {progressieTranslator(epic.progression.name)}
          </Badge>
        )}
      </div>
      {opened && (
        <>
          <p className="mijninkomen-backlog-item__description">{epic.description}</p>
          {epic.features.length !== 0 && (
            <section>
              <Heading level={4}>Features:</Heading>
              <ul>
                {epic.features.map((feature) => (
                  <li key={feature.title} className={feature.isOpen ? "mijninkomen-roadmap-feature__completed" : ""}>
                    {feature.title} {feature.isOpen && " ✓"}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {epic.subjects && epic.subjects.length !== 0 && (
            <section>
              <Heading level={4}>Onderdelen:</Heading>
              <p>{epic.subjects.join(", ")}</p>
            </section>
          )}
          {epic.progression?.description && epic.progression?.name && (
            <section>
              <Heading level={4}>Progressie: {progressieTranslator(epic.progression.name)}</Heading>
              <p>{epic.progression.description}</p>
            </section>
          )}
        </>
      )}
    </section>
  );
}