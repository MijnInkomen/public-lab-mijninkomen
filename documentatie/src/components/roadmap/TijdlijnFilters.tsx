import { FormField, FormLabel, Textbox, Select, SelectOption } from "@utrecht/component-library-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { STATUSSEN, type epicType } from "./RoadmapBacklog";

export type filterPropType = {
  setFilter: (filter: (epic: epicType) => boolean) => void
};
export function BacklogFilters({ setFilter }: filterPropType) {
  const [textFilter, setTextFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  
  const statussen = useRef(STATUSSEN.map((status) => status.naam));
  const filterEpics = useCallback((epic: epicType) => {
    if (!(textFilter || statusFilter)) {
      return true;
    }
    
    if (statusFilter && !epic.onderdelen.some((onderdeel) => onderdeel === statusFilter)) {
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
  }, [textFilter, statusFilter]);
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
        <FormLabel className="mijninkomen-backlog-filter__label">Status</FormLabel>
        <Select className="mijninkomen-backlog-filter" defaultValue=""
          onInput={(e) => setStatusFilter(e.currentTarget.value)}
        >
          <SelectOption value="">Alle</SelectOption>
          {statussen.current.map((status) => (
            <SelectOption value={status} key={status}>{status}</SelectOption>
          ))}
        </Select>
      </FormField>
    </div>
  );
}