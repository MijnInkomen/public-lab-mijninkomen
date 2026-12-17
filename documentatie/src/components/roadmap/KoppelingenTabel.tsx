import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from "@utrecht/component-library-react";
import { useState, useCallback, useEffect } from "react";

// Statisch adres voor testing
const ADRES = "/community/koppelingen.json";

const statusText = {
  "GELUKT": "✓ Gelukt",
  "WAARSCHUWING": "! Waarschuwing",
  "MISLUKT": "✕ Mislukt",
} as const;

type APIresponseType = {
  koppelingen: koppeling[],
};
type koppeling = {
  source: string,
  description: string,
  time: string,
  status: keyof typeof statusText,
};

export function KoppelingTabel() {
  const [rows, setRows] = useState<null | false | koppeling[]>(null);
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

          const json: APIresponseType = await response.json();
          setRows(json["koppelingen"]);
      } catch(e) {
          console.error(e);
          setRows(false);
      }
  }, []);

  useEffect(() => {
    haalOp();
  }, [haalOp]);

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