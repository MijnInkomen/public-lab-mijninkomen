import nodemailer from 'nodemailer';
import type { OpgeslagenAanvraag } from './opslag.ts';

export interface Mail {
  stuurWeigering: (aanvraag: OpgeslagenAanvraag, reden: string) => Promise<void>;
}

interface Instellingen {
  host: string;
  port: number;
  van: string;
}

const ONDERWERP = 'Je aanvraag voor MijnInkomen';

// Maakt tekst veilig voor HTML: < > & " ' worden codes, zodat ingevulde HTML niet wordt uitgevoerd.
// Regeleinden worden <br>, zodat alinea's in de reden blijven staan.
const escape = (tekst: string) =>
  tekst.replace(/[&<>"']/g, (teken) => `&#${teken.charCodeAt(0)};`).replace(/\r?\n/g, '<br>');

/** De acceptatiemail stuurt Keycloak, want die bevat de link om het account in te stellen. */
export const maakWeigeringsmail = ({ naam }: OpgeslagenAanvraag, reden: string) => {
  // Alleen de voornaam voor de aanhef: 'Beste Sam,'.
  const voornaam = naam.split(/\s+/)[0] || naam;
  const tekst = [
    `Beste ${voornaam},`,
    'Je hebt toegang aangevraagd tot de communityomgeving van MijnInkomen. Helaas kunnen we je aanvraag niet goedkeuren.',
    `Reden:\n${reden}`,
    'Heb je vragen? Neem dan contact met ons op via de contactpagina op de website.',
    'Met vriendelijke groet,\nHet programmateam van MijnInkomen',
  ];

  return {
    subject: ONDERWERP,
    // Elke mail heeft een tekstversie én een HTML-versie; de mailapp kiest zelf welke hij toont.
    text: tekst.join('\n\n'),
    html: tekst.map((alinea) => `<p>${escape(alinea)}</p>`).join(''),
  };
};

export const maakMail = ({ host, port, van }: Instellingen): Mail => {
  // Verbinding met de mailserver. Lokaal is dat Mailpit (localhost:8025), dus er gaat niets echt de deur uit.
  const verzender = nodemailer.createTransport({ host, port, secure: false });

  return {
    stuurWeigering: async (aanvraag, reden) => {
      await verzender.sendMail({ from: van, to: aanvraag.email, ...maakWeigeringsmail(aanvraag, reden) });
    },
  };
};
