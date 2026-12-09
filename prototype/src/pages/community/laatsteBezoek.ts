/**
 * Sinds je laatste bezoek (review 9 december: het platform unieker maken)
 * Onthoudt op welke dag je Home voor het laatst bekeek, zodat Home kan laten zien wat er sindsdien
 * nieuw is. Het wordt alleen in je eigen browser bewaard (localStorage), en het prototype werkt ook
 * als dat niet kan: dan kijkt Home 30 dagen terug.
 * Bij de echte bouw: de datum van je vorige bezoek komt uit je account.
 */
const VANDAAG = 'mijninkomen-bezoek-vandaag';
const VORIG = 'mijninkomen-bezoek-vorig';

const naarIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** De dag van je vorige bezoek ('JJJJ-MM-DD'), of null als die er niet is */
export function vorigBezoek(): string | null {
  const vandaag = naarIso(new Date());
  try {
    const laatst = localStorage.getItem(VANDAAG);
    if (laatst && laatst !== vandaag) localStorage.setItem(VORIG, laatst);
    localStorage.setItem(VANDAAG, vandaag);
    return localStorage.getItem(VORIG);
  } catch {
    return null;
  }
}

/** 30 dagen geleden, als er nog geen vorig bezoek is */
export function dertigDagenTerug() {
  const d = new Date();
  d.setDate(d.getDate() - 30);
  return naarIso(d);
}
