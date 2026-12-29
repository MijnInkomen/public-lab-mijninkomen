import { useEffect, useState } from 'react';

interface Gebruiker {
  email?: string;
  groups?: string[];
  preferredUsername?: string;
}

// Eén gedeelde vraag aan de server: alle componenten gebruiken dezelfde uitkomst.
let gebruiker: Promise<Gebruiker | null> | undefined;

// Zonder Nginx, zoals bij `pnpm start`, geeft dit adres geen JSON en is niemand ingelogd.
// oauth2-proxy geeft bij /oauth2/userinfo het e-mailadres en de rollen (groups) van wie ingelogd is.
const haalGebruikerOp = () =>
  (gebruiker ??= fetch('/oauth2/userinfo').then(
    (antwoord) =>
      antwoord.ok && antwoord.headers.get('content-type')?.includes('json')
        ? (antwoord.json() as Promise<Gebruiker>)
        : null,
    () => null,
  ));

const useGebruiker = () => {
  const [huidigeGebruiker, setGebruiker] = useState<Gebruiker | null>(null);

  useEffect(() => {
    haalGebruikerOp().then(setGebruiker);
  }, []);

  return huidigeGebruiker;
};

// Alleen voor wat je ziet (menu-items). De echte beveiliging zit in Nginx en de API.
export const useIngelogd = () => useGebruiker() !== null;

/** De naam waarmee iemand bijvoorbeeld een agendapunt aandraagt. */
export const useGebruikersnaam = () => {
  const gebruiker = useGebruiker();
  return gebruiker?.preferredUsername ?? gebruiker?.email ?? 'Communitylid';
};

/** Alleen voor de weergave. Nginx en de API controleren de rol zelf. */
export const useIsAdmin = () => useGebruiker()?.groups?.includes('admin') ?? false;

/** Alleen voor de weergave. Nginx en de API controleren de rol zelf. */
export const useIsHoofdbeheerder = () => useGebruiker()?.groups?.includes('hoofdbeheerder') ?? false;

/** Het e-mailadres waarmee je bent ingelogd, of undefined als je niet bent ingelogd. */
export const useEmail = () => useGebruiker()?.email?.toLowerCase();
