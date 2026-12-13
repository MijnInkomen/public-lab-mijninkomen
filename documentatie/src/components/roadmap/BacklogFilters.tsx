import { FormField, FormLabel, Textbox, Select, SelectOption } from "@utrecht/component-library-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { epicType } from "./RoadmapBacklog";

export type filterPropType = {
  backlog: epicType[],
  setFilter: (filter: (epic: epicType) => boolean) => void
};

export function BacklogFilters({ backlog, setFilter }: filterPropType) {
  const [textFilter, setTextFilter] = useState("");
  const [tertiaalFilter, setTertiaalFilter] = useState("");
  const [onderdeelFilter, setOnderdeelFilter] = useState("");

  const filterOptions = useMemo(() => {
    const tertialen = new Set<string>();
    const onderdelen = new Set<string>();
    for (const epic of backlog) {
      epic.tertialen.forEach((tertiaal) => tertialen.add(tertiaal));
      epic.onderdelen.forEach((onderdeel) => onderdelen.add(onderdeel));
    }

    return {
      tertiaal: [...tertialen].sort(),
      onderdeel: [...onderdelen].sort(),
    };
  }, [backlog]);

  const filterEpics = useCallback((epic: epicType) => {
    if (!(textFilter || tertiaalFilter || onderdeelFilter)) {
      return true;
    }
    
    if (tertiaalFilter && !epic.tertialen.some((tertiaal) => tertiaal === tertiaalFilter)) {
      return false;
    }

    if (onderdeelFilter && !epic.onderdelen.some((onderdeel) => onderdeel === onderdeelFilter)) {
      return false;
    }

    if (textFilter && !(
      epic.code.toLowerCase().includes(textFilter) ||
      epic.title.toLowerCase().includes(textFilter) ||
      epic.description?.toLowerCase().includes(textFilter)
    )) {
      return false;
    }

    return true;
  }, [textFilter, tertiaalFilter, onderdeelFilter]);
  useEffect(() => setFilter(filterEpics));

  return (
    <div className="mijninkomen-backlog-filters">
      <FormField className="mijninkomen-backlog-filter__container">
        <FormLabel htmlFor="zoek-filter" className="mijninkomen-backlog-filter__label">Zoeken</FormLabel>
        <Textbox id="zoek-filter" className="mijninkomen-backlog-filter"
          onInput={(e) => setTextFilter(e.currentTarget.value.toLowerCase())}
        />
      </FormField>
      <FormField className="mijninkomen-backlog-filter__container">
        <FormLabel className="mijninkomen-backlog-filter__label">Onderdeel</FormLabel>
        <Select className="mijninkomen-backlog-filter" defaultValue=""
          onInput={(e) => setOnderdeelFilter(e.currentTarget.value)}
        >
          <SelectOption value="">Alle</SelectOption>
          {filterOptions.onderdeel.map((onderdeel) => (
            <SelectOption value={onderdeel} key={onderdeel}>{onderdeel}</SelectOption>
          ))}
        </Select>
      </FormField>
      <FormField className="mijninkomen-backlog-filter__container">
        <FormLabel className="mijninkomen-backlog-filter__label">Tertiaal</FormLabel>
        <Select className="mijninkomen-backlog-filter" defaultValue=""
          onInput={(e) => setTertiaalFilter(e.currentTarget.value)}
        >
          <SelectOption value="">Alle</SelectOption>
          {filterOptions.tertiaal.map((tertiaal) => (
            <SelectOption value={tertiaal} key={tertiaal}>{tertiaal}</SelectOption>
          ))}
        </Select>
      </FormField>
    </div>
  );
}