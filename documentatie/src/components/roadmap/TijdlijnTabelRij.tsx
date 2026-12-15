import { useState } from "react";
import type { filteredObj } from "./TijdlijnTabel";
import { Badge } from "../home/Badge";
import { Button, Heading, TableCell, TableHeaderCell, TableRow } from "@utrecht/component-library-react";

type props = {
  name: string,
  currentTertiaalIdx: number,
  epics: filteredObj extends Map<any, infer I> ? I : never,
  idx: number,
};
export function TijdlijnTabelRij({ name, currentTertiaalIdx, epics, idx }: props) {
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
        <Heading level={5}>{name}</Heading>
        <p>{count} {count === 1 ? "epic" : "epics"}</p>
      </div>
      {!opened && (
        epics.map((epicGroup, idx) => {
          if (epicGroup.length === 0) {
            return <div className="mijninkomen-tijdlijn-tabel__cell" key={idx}></div>;
          }
          return (
            <div className="mijninkomen-tijdlijn-tabel__cell" key={idx}>
              <Badge soort="status">{epicGroup.length}</Badge>
            </div>
          );
        })
      )}
      {opened && (
        epics.map((epicGroup, idx) => (
          <div className="mijninkomen-tijdlijn-tabel__cell" key={idx}>
            {epicGroup.map((epic) => (
              <Button key={epic.code} className="mijninkomen-tijdlijn-epic__button">{epic.title}</Button>
            ))}
          </div>
        ))
      )}
    </div>
  );
}