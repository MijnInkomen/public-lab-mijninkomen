import { Heading, Paragraph, Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from "@utrecht/component-library-react";
import { useState, useCallback, useEffect } from "react";
import { BacklogItem } from "./BacklogItem";
import { BacklogFilters } from "./BacklogFilters";
import { BacklogKolom } from "./BacklogKolom";

// Statisch adres voor testing
const ADRES = "/community/roadmap.json";

// Dynamische adres connectie aan github API
// const ADRES = "/api/roadmap/privaat/roadmap";

const statusText = {
  "GELUKT": "✓ Gelukt",
  "WAARSCHUWING": "! Waarschuwing",
  "MISLUKT": "✕ Mislukt",
} as const;

type input = {
  source: string,
  description: string,
  time: string,
  status: keyof typeof statusText,
}[];
export function KoppelingTabel({ input }: { input: input}) {
  const [rows, setRows] = useState<null | false | input>(input);
  // const haalOp = useCallback(async () => {
  //     try {
  //         const response = await fetch(ADRES);
  //         if (response.status === 401) {
  //           window.location.assign("/inloggen/");
  //           return;
  //         }

  //         if (response.status === 403) {
  //           window.location.assign("/geen-toegang/");
  //           return;
  //         }

  //         if (!response.ok) {
  //             throw new Error(`Status ${response.status}`);
  //         }

  //         setBacklog((await response.json())["roadmap"]);
  //     } catch(e) {
  //         console.error(e);
  //         setBacklog(false);
  //     }
  // }, []);

  // if (!backlog) {
  //   useEffect(() => {
  //       haalOp();
  //   }, [haalOp]);
  // }

  if (rows === null) {
    return <>De roadmap is aan het laden...</>;
  }
  
  if (rows === false) {
    return <>Er ging iets mis met het laden, probeer later opnieuw</>;
  }
  
  if (rows.length === 0) {
    return <>Er zijn momenteel nog geen koppelingen gemaakt, kijk later opnieuw voor nieuwe items</>;
  }

  return (
    <Table className="mijninkomen-koppeling-tabel">
      <TableHeader className="mijninkomen-koppeling-tabel__header">
        <TableRow>
          <TableHeaderCell>Bron</TableHeaderCell>
          <TableHeaderCell>Wat is er gebeurd?</TableHeaderCell>
          <TableHeaderCell>Wanneer</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((rowData) => (
          <TableRow key={rowData.description + rowData.time}>
            <TableCell>{rowData.source}</TableCell>
            <TableCell>{rowData.description}</TableCell>
            <TableCell>{rowData.time}</TableCell>
            <TableCell className={`mijninkomen-koppeling-tabel-status__${rowData.status}`}>
              {statusText[rowData.status]}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}