import { Heading, Paragraph } from "@utrecht/component-library-react";
import { useState, useCallback, useEffect } from "react";
import { BacklogItem } from "./BacklogItem";
import { BacklogFilters } from "./BacklogFilters";
import { BacklogKolom } from "./BacklogKolom";

// Deze constante staan gelijk aan de constante in het roadmap-api/src/opslag.ts bestand
export type statusTypes = typeof STATUSSEN[number]["naam"];
export const STATUSSEN = [
  {
    naam: "Trechter",
    uitleg: "Deze Epics zijn nog in overleg"
  },
  {
    naam: "Refinement",
    uitleg: "Aan deze Epics wordth nog het laatste werk gedaan om ze af te maken"
  },
  {
    naam: "PI Ready",
    uitleg: "Deze Epics zijn klaar voor de PI Planning"
  },
  {
    naam: "In Behandeling",
    uitleg: "Aan deze Epics wordt momenteel gewerkt"
  },
] as const;
const RELEASES = ["Inari", "Junin", "Kivu"] as const;
const PROGRESSIE_TYPES = ["ON_TRACK", "AT_RISK_TAME", "AT_RISK_DEPENDENCEIS", "AT_RISK_DANGEROUS"] as const;

export type epicType = {
  code: string,
  title: string,
  description: string,
  status: typeof STATUSSEN[number]["naam"];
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

type filteredObj = {[key in statusTypes]: epicType[]} & {"changed": boolean};

type filter = (epic: epicType) => boolean;

// Statisch adres voor testing
const ADRES = "/community/roadmap.json";

// Dynamische adres connectie aan github API
// const ADRES = "/api/roadmap/privaat/roadmap";

type input = {backlog: {roadmap: null | epicType[]}}
export function RoadmapBacklog(input: input) {
  const [backlog, setBacklog] = useState<null | false | epicType[]>(input.backlog.roadmap);

  const [filter, setFilter] = useState<null | filter>(null);
  const [filtered, setFiltered] = useState<filteredObj>({
    "changed": false,
    "In Behandeling": [],
    "PI Ready": [],
    "Refinement": [],
    "Trechter": [],
  });
  const [count, setCount] = useState(0);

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

  if (!filtered.changed) {
    setFiltered((obj) => {
      STATUSSEN.forEach((status) => obj[status.naam].length = 0);
      setCount(0);
      obj.changed = true;
  
      for (const epic of backlog) {

        if (filter && !filter(epic)) {
          continue;
        }
    
        obj[epic.status].push(epic);
        setCount((old) => old + 1);
      }
    
      return obj;
    });
  }

  function updateFilter(filter: filter) {
    filtered.changed = false; 
    setFilter(() => filter);
  }

  return (
    <>
      <BacklogFilters backlog={backlog} setFilter={updateFilter}/>
      <p className="mijninkomen-backlog-counter">{`${count} ${count == 1 ? "epic" : "epics"}`}</p>
      <section aria-labelledby='roadmap-epics' className="container mijninkomen-backlog__container">
        {filtered && STATUSSEN.map((status) => (
          <BacklogKolom title={status.naam} description={status.uitleg} epics={filtered[status.naam]} key={status.naam} />
        ))}
      </section>
    </>
  );
}