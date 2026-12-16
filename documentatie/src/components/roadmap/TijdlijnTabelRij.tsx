import { useState } from "react";
import { IconChevronRight } from "@tabler/icons-react";
import type { filteredObj } from "./TijdlijnTabel";
import { Badge } from "../home/Badge";
import { Button, Heading, TableCell, TableHeaderCell, TableRow } from "@utrecht/component-library-react";
import type { epicType } from "./RoadmapBacklog";

type props = {
  name: string,
  currentTertiaalIdx: number,
  epics: filteredObj extends Map<any, infer I> ? I : never,
  idx: number,
  epicSelector: (epic: epicType) => void,
};
export function TijdlijnTabelRij({ name, currentTertiaalIdx, epics, idx, epicSelector, }: props) {
  const [opened, setOpened] = useState(false);
  const [count, setCount] = useState(0);

  const foundEpics = new Set();
  for (const epicGroup of epics) {
    for (const epic of epicGroup) {
      foundEpics.add(epic.code);
    }
  }
  if (foundEpics.size !== count) {
    setCount(foundEpics.size);
  }

  return (
    <div className="mijninkomen-tijdlijn-tabel__row">
      <div className="mijninkomen-tijdlijn-tabel__row-title" onClick={() => setOpened(!opened)}>
        <div>
          <IconChevronRight
            className={`mijninkomen-tijdlijn-tabel__row-arrow arrow-${opened ? "opened" : "closed"}`}
          />
          <Heading level={5}>{name}</Heading>
        </div>
        <p>{count} {count === 1 ? "epic" : "epics"}</p>
      </div>
      {!opened && (
        epics.map((epicGroup, idx) => {
          if (epicGroup.length === 0) {
            return (
            <div
              className={`
                ${idx === currentTertiaalIdx ? "mijninkomen-tijdlijn-tabel__cell-current" : ""}
                `} 
              key={idx}>
            </div>
          );
          }
          return (
            <div
              className={`
                ${idx === currentTertiaalIdx ? "mijninkomen-tijdlijn-tabel__cell-current" : ""}
                `} 
              key={idx}>
              <Badge soort="status">{epicGroup.length}</Badge>
            </div>
          );
        })
      )}
      {opened && (
        epics.map((epicGroup, idx) => (
          <div
            className={`
              ${idx === currentTertiaalIdx ? "mijninkomen-tijdlijn-tabel__cell-current" : ""}
              `} 
            key={idx}>
            {epicGroup.map((epic) => (
              <button
              key={epic.code} className="mijninkomen-tijdlijn-epic__button"
              onClick={(e) => epicSelector(epic)}
              >{epic.title}</button>
            ))}
          </div>
        ))
      )}
    </div>
  );
}