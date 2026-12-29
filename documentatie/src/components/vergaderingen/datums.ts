// Datums zijn overal tekst in de vorm JJJJ-MM-DD. Rekenen gebeurt om 12.00 uur, zodat zomertijd geen dag verschuift.

export const naarDatum = (iso: string) => new Date(`${iso}T12:00:00`);

export const naarIso = (datum: Date) =>
  `${datum.getFullYear()}-${String(datum.getMonth() + 1).padStart(2, '0')}-${String(datum.getDate()).padStart(2, '0')}`;

export const vandaag = () => naarIso(new Date());

export const plusDagen = (iso: string, dagen: number) => {
  const datum = naarDatum(iso);
  datum.setDate(datum.getDate() + dagen);
  return naarIso(datum);
};

/** De maandag van de week waarin de datum valt. */
export const maandagVan = (iso: string) => plusDagen(iso, -((naarDatum(iso).getDay() + 6) % 7));

export const opmaak = (iso: string, opties: Intl.DateTimeFormatOptions) =>
  naarDatum(iso).toLocaleDateString('nl-NL', opties);

/** Bijvoorbeeld: dinsdag 17 november 2026. */
export const voluit = (iso: string) =>
  opmaak(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Bijvoorbeeld: 18 december 2026. */
export const datumMetJaar = (iso: string) => opmaak(iso, { day: 'numeric', month: 'long', year: 'numeric' });

export const hoofdletter = (tekst: string) => tekst.charAt(0).toUpperCase() + tekst.slice(1);
