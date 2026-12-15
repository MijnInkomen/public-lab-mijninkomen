import { useState } from "react";
import type { filteredObj } from "./TijdlijnTabel";
import { Badge } from "../home/Badge";
import { Heading, TableCell, TableHeaderCell, TableRow } from "@utrecht/component-library-react";

type props = {
  name: string,
  currentTertiaalIdx: number,
  epics: filteredObj extends Map<any, infer I> ? I : never,
};
export function TijdlijnTabelRij({ name, currentTertiaalIdx, epics }: props) {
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

  if (!opened) {
    return (
      <TableRow className="mijninkomen-tijdlijn-tabel__row-header">
        <TableHeaderCell>
          <Heading level={5}>{name}</Heading>
          <p>{count} {count === 1 ? "epic" : "epics"}</p>
        </TableHeaderCell>
        {epics.map((epicGroup, idx) => {
          if (epicGroup.length === 0) {
            return <TableCell className="mijninkomen-tijdlijn-tabel__cell" key={idx}></TableCell>;
          }
          return (
            <TableCell className="mijninkomen-tijdlijn-tabel__cell" key={idx}>
              <Badge soort="status">{epicGroup.length}</Badge>
            </TableCell>
          );
        })}
      </TableRow>
    );
  }

}