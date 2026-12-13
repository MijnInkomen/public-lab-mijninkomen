import { Heading, Paragraph } from "@utrecht/component-library-react";
import { useState, useCallback, useEffect } from "react";
import { BacklogItem } from "./BacklogItem";
import { BacklogFilters } from "./BacklogFilters";

type statusTypes = typeof STATUSSEN[number]["naam"];
const STATUSSEN = [
  {
    naam: "Trechter",
    uitleg: "Deze Epics zijn nog in overleg"
  },
  {
    naam: "PI Ready",
    uitleg: "Deze Epics zijn klaar voor de PI Planning"
  },
  {
    naam: "In Behandeling",
    uitleg: "Aan deze Epics wordt momenteel gewerkt"
  },
  {
    naam: "Refinement",
    uitleg: "Aan deze Epics wordth nog het laatste werk gedaan om ze af te maken"
  },
] as const;

export type epicType = {
  code: string,
  tertialen: string[],
  onderdelen: string[],
  progressie?: {
    type: "GOED" | "RISICO",
    beschrijving: string,
  },
  title: string,
  status: statusTypes,
  features: featureType[],
} & ({
  description: string,
  gebruikers: string[],
} | {
  description: null,
  gebruikers: null,
});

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
        {filtered && STATUSSEN.map((status) => {
          return (
            <section key={status.naam} className="mijninkomen-backlog__kolom">
              <Heading level={3} id={status.naam}>{status.naam}</Heading>
              <Paragraph>{status.uitleg}</Paragraph>
              {filtered[status.naam].map((epic) => (
                <BacklogItem key={epic.code} epic={epic} />
              ))}
            </section>
          );
        })}
      </section>
    </>
  );
}