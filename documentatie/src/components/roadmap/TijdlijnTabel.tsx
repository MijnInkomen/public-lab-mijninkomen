import { useState, useCallback, useEffect, useMemo, useRef } from "react";

import { type statusTypes } from "./RoadmapBacklog";
import { Table, TableHeader, TableHeaderCell, TableRow, Heading, TableBody, PreHeading } from "@utrecht/component-library-react";
import { TijdlijnTabelRij } from "./TijdlijnTabelRij";
import { Badge } from "../home/Badge";
import { TijdlijnEpicCard } from "./TijdlijnEpicCard";
import { maandenVanTertiaal } from "./utils";
import { TijdlijnFilters } from "./TijdlijnFilters";

const RELEASES = ["Inari", "Junin", "Kivu"] as const;
const PROGRESSIE_TYPES = ["ON_TRACK", "AT_RISK_TAME", "AT_RISK_DEPENDENCEIS", "AT_RISK_DANGEROUS"] as const;

export type epicType = {
  code: string,
  title: string,
  description: string,
  status: statusTypes;
  periods: string[] | null,
  progression:{
    name: typeof PROGRESSIE_TYPES[number] | null,
    description: string | null,
  } | null,
  release: typeof RELEASES[number] | null,
  parent: {
    code: string | null,
    description: string | null,
  } | null,
  storyPoints: number | null,
  owners: string[] | null,
  subjects: string[] | null,
  labels: string[],
  isOpen: boolean,
  features: featureType[];
}

type featureType = {
  title: string,
  description: string,
  isOpen: boolean
};
type APIresponseType = {
  roadmap: epicType[],
};

function insertEpicsIntoTable(epics: epicType[], filter: filter | null, currYear: number) {
  const filtered: filteredObj = new Map();
  let epicCount = 0;

  for (const epic of epics) {
    console.log(epic.periods);
    if (filter && !filter(epic)) {
      continue;
    }
    
    let isInserted = false;
    function insertEpicIntoIdx(idx: number) {
      if (!isInserted) {
        isInserted = true;
        epicCount += 1;
      }

      for (const onderdeel of epic.subjects || []) {
        filtered.getOrInsert(onderdeel, [[], [], [], [], []])[idx].push(epic);
      }
    }

    if (!epic.periods?.length) {
      insertEpicIntoIdx(4);
      continue;
    }

    for (const tertiaal of epic.periods) {
      const [periode, year] = tertiaal.split(" ");
      if (!(periode && year && !isNaN(parseInt(year)))) {
        insertEpicIntoIdx(4);
        continue;
      }

      switch (currYear - parseInt(year)) {
        case 1: {
          insertEpicIntoIdx(3);
          break;
        }

        case 0: {
          const idx = parseInt(periode.at(-1) || "0") - 1;
          if (idx >= 0 && idx <= 3) {
            insertEpicIntoIdx(idx);
          }
          break;
        }
      }
    };

  }
  
  return {obj: filtered, count: epicCount};
}

export type filteredObj = Map<string, [epicType[], epicType[], epicType[], epicType[], epicType[]]>;

type filter = (epic: epicType) => boolean;

// Statisch adres voor testing
const ADRES = "/community/roadmap.json";

// Dynamische adres connectie aan github API
// const ADRES = "/api/roadmap/privaat/roadmap";

type input = {roadmap: null | epicType[]};
export function TijdlijnTabel({ input } : { input: input }) {
  const currYear = Temporal.Now.plainDateISO().year;

  const [backlog, setBacklog] = useState<null | false | epicType[]>(input.roadmap);
  const [filter, setFilter] = useState<null | filter>(null);

  const [filtered, setFiltered] = useState<filteredObj>(new Map());
  const hasFiltered = useRef(false);

  const [count, setCount] = useState(0);

  const [selectedEpic, setSelectedEpic] = useState<epicType | null>(null);

  const haalOp = useCallback(async () => {
      try {
          const response = await fetch(ADRES);
          if (response.status === 401) {
            window.location.assign("/inloggen/");
            return;
          }

          if (response.status === 403) {
            window.location.assign("/geen-toegang/");
            return;
          }

          if (!response.ok) {
              throw new Error(`Status ${response.status}`);
          }

          setBacklog((await response.json())["roadmap"]);
      } catch(e) {
          console.error(e);
          setBacklog(false);
      }
  }, []);

  if (!backlog) {
    useEffect(() => {
        haalOp();
    }, [haalOp]);
  }

  if (backlog === null) {
    return <>De roadmap is aan het laden...</>;
  }
  
  if (backlog === false) {
    return <>Er ging iets mis met het laden, probeer later opnieuw</>;
  }
  
  if (backlog.length === 0) {
    return <>De roadmap is momenteel leeg, kijk later opnieuw voor nieuwe items</>;
  }
  
  if (!hasFiltered.current) {
    setFiltered(() => {
      hasFiltered.current = true;
      const {obj, count} = insertEpicsIntoTable(backlog, filter, currYear);
      setCount(count);
      return obj;
    });
  }

  function updateFilter(filter: filter) {
    hasFiltered.current = false;
    setFilter(() => filter);
  }

  const epicWidget = useRef<HTMLElement | null>(null);
  function handleClick(epic: epicType): void {
    setSelectedEpic(epic);
    if (epicWidget.current) {
      epicWidget.current.scrollIntoView(true);
    }
  }

  const currMonth = Temporal.Now.plainDateISO().month;
  const currTertiaalIdx = Math.ceil(currMonth / 4) - 1;
  return (
    <>
      <TijdlijnFilters backlog={backlog} setFilter={updateFilter} />
      <p className="mijninkomen-backlog-counter">{`${count} ${count == 1 ? "epic" : "epics"}`}</p>
      <section className="mijninkomen-tijdlijn-tabel__container">
        <div className="mijninkomen-tijdlijn-tabel">
          <div className="mijninkomen-tijdlijn-tabel__header">
            <div className="mijninkomen-tijdlijn-tabel__row">
              <div>
                <Heading level={5}>Ontwikkelijn</Heading>
              </div>
              {[1, 2, 3].map((tertiaal) => {
                const isCurrTertiaal = tertiaal === currTertiaalIdx + 1;
                const [start, end] = maandenVanTertiaal(tertiaal);
                return (
                  <div key={tertiaal} className={isCurrTertiaal ? "mijninkomen-tijdlijn-tabel__header-current" : ""}>
                    <Heading level={5}>T{tertiaal} {currYear}
                      { isCurrTertiaal ? <Badge soort="status">NU</Badge> : ""}
                    </Heading>
                    <p>{start} - {end} {currYear}</p>
                  </div>
                );
              })}
              <div>
                <Heading level={5}>{currYear + 1}</Heading>
                <p>heel {currYear + 1}</p>
              </div>
              <div>
                <Heading level={5}>Nog niet gepland</Heading>
                <p>nog geen tertiaal gekozen</p>
              </div>
            </div>
          </div>
          <div className="mijninkomen-tijdlijn-tabel__body">
            {[...filtered.entries()].map(([name, groups], idx) => (
              <TijdlijnTabelRij 
                name={name} epics={groups} currentTertiaalIdx={currTertiaalIdx} idx={idx} key={idx}
                epicSelector={handleClick}
              />
            ))}
          </div>
        </div>
      </section>
      {selectedEpic && (
        <TijdlijnEpicCard epic={selectedEpic} innerRef={epicWidget} closer={() => setSelectedEpic(null)} />
      )}
    </>
  );
}