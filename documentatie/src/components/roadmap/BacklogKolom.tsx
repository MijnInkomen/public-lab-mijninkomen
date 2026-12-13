import { Heading, Button } from "@utrecht/component-library-react";
import type { epicType } from "./RoadmapBacklog";
import { BacklogItem } from "./BacklogItem";
import { useRef, useState } from "react";


type propType = {
  title: string,
  description: string,
  epics: epicType[],
};
export function BacklogKolom({ title, description, epics }: propType) {
  const [showAll, setShowAll] = useState(false);
  const [shownEpics, setShownEpics] = useState<epicType[]>(epics.slice(0, 6));
  const isInitiated = useRef(false);
  
  function toggleEpics() {
    setShownEpics(!showAll ? epics : epics.slice(0, 6));
    setShowAll(!showAll);
  }

  if (!isInitiated.current) {
    toggleEpics();
    isInitiated.current = true;
  } else {
    isInitiated.current = false;
  }

  return (
    <section key={title} className="mijninkomen-backlog__kolom">
      <Heading level={3} id={title}>{title}</Heading>
      <p>{description}</p>
      {shownEpics.map((epic) => (
        <BacklogItem key={epic.code} epic={epic} />
      ))}
      {epics.length > 6 && (
        <Button onClick={toggleEpics} className="mijninkomen-backlog__button">
          {showAll ? "Toon minder" : `Toon alle (${epics.length})`}
        </Button>
      )}
    </section>
  );
}