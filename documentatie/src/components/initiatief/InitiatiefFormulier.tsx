/**
 * HET INITIATIEFFORMULIER (niveau 1 en niveau 2)
 *
 * Eén formulier voor beide pagina's "Initiatief melden". Welke velden erin staan en waar het
 * naartoe gaat, geeft de pagina mee (zie content.ts).
 * 1. Bij versturen controleert het formulier eerst zelf de velden. Fout? Dan zie je bovenaan een
 *    lijst met fouten, en bij elk veld wat er mis is.
 * 2. Klopt alles, dan stuurt het formulier de gegevens naar de API (toegang-api).
 * 3. Vindt de API toch nog een fout (status 422), dan komt die bij het juiste veld te staan.
 * 4. Gelukt? Dan verschijnt er een groen vak met een bedankje, net als bij Toegang aanvragen.
 */
import {
  Alert,
  Button,
  FormField,
  FormFieldDescription,
  FormFieldErrorMessage,
  FormLabel,
  Select,
  SelectOption,
  Textarea,
  Textbox,
} from '@utrecht/component-library-react';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from '../Link';
import { community, formulier, type Veld, type VeldNaam } from './content';
import '../toegang/toegang.css';
import './initiatief.css';

type Invoer = Partial<Record<VeldNaam, string>>;

const E_MAILADRES = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INLOGGEN = '/inloggen/';

/** Hetzelfde als de controle in toegang-api/src/initiatieven.ts, zodat je de fout meteen ziet. */
const isVeiligeLink = (waarde: string) => {
  try {
    return new URL(waarde).protocol === 'https:';
  } catch {
    return false;
  }
};

/** Geeft de foutmelding voor dit veld, of true als het goed is ingevuld. */
const controleer = (veld: Veld, waarde = '') => {
  const schoon = waarde.trim();
  if (!schoon) return veld.fout ?? true;
  if (veld.maxLengte && schoon.length > veld.maxLengte) return formulier.foutLang(veld.maxLengte);
  if (veld.opties && !veld.opties.some(({ waarde: optie }) => optie === schoon)) return veld.fout ?? true;
  if (veld.type === 'email' && !E_MAILADRES.test(schoon)) return formulier.foutEmail;
  if (veld.type === 'url' && !isVeiligeLink(schoon)) return formulier.foutLink;
  return true;
};

/** Stuurt het formulier naar de API. 422 = de API vond fouten; die komen per veld terug. */
const verstuur = async (adres: string, invoer: Invoer): Promise<{ fouten?: Invoer }> => {
  const antwoord = await fetch(adres, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoer),
  });
  if (antwoord.status === 401) {
    window.location.assign(INLOGGEN);
    return {};
  }
  if (antwoord.ok) return {};
  if (antwoord.status === 422) return antwoord.json();
  throw new Error(`Status ${antwoord.status}`);
};

/** Niveau 2: wie is ingelogd? Zo ziet het lid namens wie het initiatief wordt ingediend. */
const useIndiener = (aan: boolean) => {
  const [indiener, setIndiener] = useState<{ naam: string; organisatie: string | null }>();

  useEffect(() => {
    if (!aan) return;
    fetch('/api/account')
      .then((antwoord) => {
        if (antwoord.status === 401) return window.location.assign(INLOGGEN);
        return antwoord.ok ? antwoord.json().then(setIndiener) : undefined;
      })
      // Lukt het niet, dan zie je alleen de zin niet. Versturen kan nog steeds.
      .catch(() => undefined);
  }, [aan]);

  return indiener;
};

interface Props {
  /** Waar het formulier heen gaat: /api/initiatieven (niveau 1) of /api/initiatieven/community (niveau 2). */
  adres: string;
  velden: Veld[];
  knop: string;
  bevestiging: string;
  /** Uniek voorvoegsel voor de id's van de velden. */
  idVoorvoegsel: string;
  /** Niveau 2: toon namens wie je het initiatief meldt. */
  ingelogd?: boolean;
}

export const InitiatiefFormulier = ({ adres, velden, knop, bevestiging, idVoorvoegsel, ingelogd = false }: Props) => {
  const {
    formState: { errors, isSubmitting, submitCount },
    handleSubmit,
    register,
    setError,
  } = useForm<Invoer>({ shouldFocusError: false });
  const [verzonden, setVerzonden] = useState(false);
  const [storing, setStoring] = useState(false);
  const melding = useRef<HTMLDivElement>(null);
  const indiener = useIndiener(ingelogd);
  const veldId = (naam: VeldNaam) => `${idVoorvoegsel}-${naam}`;
  const foutVelden = velden.filter(({ naam }) => errors[naam]);

  // Na versturen gaat de focus naar de melding, zodat een schermlezer die voorleest.
  useEffect(() => {
    if (verzonden || storing || foutVelden.length > 0) melding.current?.focus();
  }, [verzonden, storing, submitCount, foutVelden.length]);

  const versturen = async (invoer: Invoer) => {
    setStoring(false);
    try {
      const { fouten } = await verstuur(adres, invoer);
      if (fouten) {
        Object.entries(fouten).forEach(([naam, message]) => setError(naam as VeldNaam, { message }));
      } else {
        setVerzonden(true);
      }
    } catch {
      setStoring(true);
    }
  };

  // Net als bij Toegang aanvragen: na versturen een groen vak in de pagina (keuze Isabella).
  if (verzonden) {
    return (
      <div ref={melding} tabIndex={-1}>
        <Alert type="ok" role="status">
          <Paragraph>{bevestiging}</Paragraph>
        </Alert>
      </div>
    );
  }

  return (
    <div className="mijninkomen-formulierkaart mijninkomen-initiatief">
      {ingelogd ? (
        indiener && <Paragraph>{community.alsIndiener(indiener.naam, indiener.organisatie)}</Paragraph>
      ) : (
        <Paragraph>
          {formulier.privacy}
          <Link href="/privacy">{formulier.privacyLink}</Link>.
        </Paragraph>
      )}
      <Paragraph>{formulier.uitleg}</Paragraph>

      <div ref={melding} tabIndex={-1}>
        {storing && (
          <Alert type="error" role="alert">
            <Paragraph>{formulier.storing}</Paragraph>
          </Alert>
        )}
        {foutVelden.length > 0 && (
          <Alert type="error">
            <Paragraph>
              <strong>{formulier.samenvattingTitel}</strong>
            </Paragraph>
            <Paragraph>{formulier.samenvattingTekst}</Paragraph>
            <ul>
              {foutVelden.map(({ naam }) => (
                <li key={naam}>
                  <a href={`#${veldId(naam)}`}>{errors[naam]?.message}</a>
                </li>
              ))}
            </ul>
          </Alert>
        )}
      </div>

      <form onSubmit={handleSubmit(versturen)} noValidate>
        {velden.map((veld) => {
          const { naam, label, type, autoComplete, omschrijving, opties, fout } = veld;
          const verplicht = Boolean(fout);
          const id = veldId(naam);
          const foutTekst = errors[naam]?.message;
          const beschrijving = [omschrijving && `${id}-omschrijving`, foutTekst && `${id}-fout`].filter(Boolean);
          const gedeeld = {
            id,
            invalid: Boolean(foutTekst),
            'aria-describedby': beschrijving.join(' ') || undefined,
            'aria-required': verplicht || undefined,
            ...register(naam, { validate: (waarde) => controleer(veld, waarde) }),
          };

          return (
            <FormField key={naam} type={type === 'textarea' || type === 'select' ? 'text' : type} invalid={Boolean(foutTekst)}>
              <FormLabel htmlFor={id}>
                {label}
                {/* Het sterretje is alleen voor de ogen; aria-required vertelt het aan schermlezers. */}
                {verplicht && <span aria-hidden="true"> *</span>}
              </FormLabel>
              {omschrijving && <FormFieldDescription id={`${id}-omschrijving`}>{omschrijving}</FormFieldDescription>}
              {foutTekst && <FormFieldErrorMessage id={`${id}-fout`}>{foutTekst}</FormFieldErrorMessage>}
              {type === 'select' && (
                <Select defaultValue="" {...gedeeld}>
                  <SelectOption value="">{formulier.kies}</SelectOption>
                  {opties?.map((optie) => (
                    <SelectOption key={optie.waarde} value={optie.waarde}>
                      {optie.label}
                    </SelectOption>
                  ))}
                </Select>
              )}
              {type === 'textarea' && <Textarea rows={5} {...gedeeld} />}
              {type !== 'select' && type !== 'textarea' && <Textbox type={type} autoComplete={autoComplete} {...gedeeld} />}
            </FormField>
          );
        })}
        <Button type="submit" appearance="primary-action-button" disabled={isSubmitting}>
          {isSubmitting ? formulier.bezig : knop} <span aria-hidden="true">→</span>
        </Button>
      </form>
    </div>
  );
};
