/**
 * HET AANMELDFORMULIER VOOR EEN WEBINAR (niveau 1)
 *
 * Werkt hetzelfde als het formulier Initiatief melden (../initiatief/InitiatiefFormulier.tsx):
 * 1. Bij versturen controleert het formulier eerst zelf de velden. Fout? Dan zie je bovenaan een
 *    lijst met fouten, en bij elk veld wat er mis is.
 * 2. Klopt alles, dan stuurt het formulier de gegevens naar de API (toegang-api).
 * 3. Vindt de API toch nog een fout (status 422), dan komt die bij het juiste veld te staan.
 * 4. Gelukt? Dan verschijnt er een groen vak met een bedankje.
 */
import useIsBrowser from '@docusaurus/useIsBrowser';
import {
  Alert,
  Button,
  FormField,
  FormFieldDescription,
  FormFieldErrorMessage,
  FormLabel,
  Select,
  SelectOption,
  Textbox,
} from '@utrecht/component-library-react';
import { Paragraph } from '@utrecht/component-library-react/dist/css-module';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { datumVoluit, komendeWebinars } from '../home/content';
import { Link } from '../Link';
import { formulier, velden, type Veld, type VeldNaam } from './content';
import '../toegang/toegang.css';

type Invoer = Partial<Record<VeldNaam, string>>;

const ADRES = '/api/webinar-aanmelden';
const E_MAILADRES = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const veldId = (naam: VeldNaam) => `webinar-${naam}`;

/** Geeft de foutmelding voor dit veld, of true als het goed is ingevuld. */
const controleer = (veld: Veld, waarde = '') => {
  const schoon = waarde.trim();
  if (!schoon) return veld.fout;
  if (veld.maxLengte && schoon.length > veld.maxLengte) return formulier.foutLang(veld.maxLengte);
  if (veld.type === 'email' && !E_MAILADRES.test(schoon)) return formulier.foutEmail;
  return true;
};

/** Stuurt het formulier naar de API. 422 = de API vond fouten; die komen per veld terug. */
const verstuur = async (invoer: Invoer): Promise<{ fouten?: Invoer }> => {
  const antwoord = await fetch(ADRES, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoer),
  });
  if (antwoord.ok) return {};
  if (antwoord.status === 422) return antwoord.json();
  throw new Error(`Status ${antwoord.status}`);
};

export const WebinarFormulier = () => {
  const {
    formState: { errors, isSubmitting, submitCount },
    handleSubmit,
    register,
    setError,
  } = useForm<Invoer>({ shouldFocusError: false });
  const [verzonden, setVerzonden] = useState(false);
  const [storing, setStoring] = useState(false);
  const melding = useRef<HTMLDivElement>(null);
  // De build maakt de pagina vooraf klaar: pas in de browser is de datum van vandaag bekend.
  const isBrowser = useIsBrowser();
  const datums = isBrowser ? komendeWebinars() : [];
  const foutVelden = velden.filter(({ naam }) => errors[naam]);

  // Na versturen gaat de focus naar de melding, zodat een schermlezer die voorleest.
  useEffect(() => {
    if (verzonden || storing || foutVelden.length > 0) melding.current?.focus();
  }, [verzonden, storing, submitCount, foutVelden.length]);

  const versturen = async (invoer: Invoer) => {
    setStoring(false);
    try {
      const { fouten } = await verstuur(invoer);
      if (fouten) {
        Object.entries(fouten).forEach(([naam, message]) => setError(naam as VeldNaam, { message }));
      } else {
        setVerzonden(true);
      }
    } catch {
      setStoring(true);
    }
  };

  if (verzonden) {
    return (
      <div ref={melding} tabIndex={-1}>
        <Alert type="ok" role="status">
          <Paragraph>{formulier.bevestiging}</Paragraph>
        </Alert>
      </div>
    );
  }

  if (isBrowser && datums.length === 0) return <Paragraph>{formulier.geenDatums}</Paragraph>;

  return (
    <div className="mijninkomen-formulierkaart">
      <Paragraph>
        {formulier.privacy}
        <Link href="/privacy">{formulier.privacyLink}</Link>.
      </Paragraph>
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
          const { naam, label, type, autoComplete, omschrijving } = veld;
          const id = veldId(naam);
          const foutTekst = errors[naam]?.message;
          const beschrijving = [omschrijving && `${id}-omschrijving`, foutTekst && `${id}-fout`].filter(Boolean);
          const gedeeld = {
            id,
            invalid: Boolean(foutTekst),
            'aria-describedby': beschrijving.join(' ') || undefined,
            'aria-required': true,
            ...register(naam, { validate: (waarde) => controleer(veld, waarde) }),
          };

          return (
            <FormField key={naam} type={type === 'select' ? 'text' : type} invalid={Boolean(foutTekst)}>
              <FormLabel htmlFor={id}>
                {label}
                {/* Het sterretje is alleen voor de ogen; aria-required vertelt het aan schermlezers. */}
                <span aria-hidden="true"> *</span>
              </FormLabel>
              {omschrijving && <FormFieldDescription id={`${id}-omschrijving`}>{omschrijving}</FormFieldDescription>}
              {foutTekst && <FormFieldErrorMessage id={`${id}-fout`}>{foutTekst}</FormFieldErrorMessage>}
              {type === 'select' ? (
                <Select defaultValue="" {...gedeeld}>
                  <SelectOption value="">{formulier.kies}</SelectOption>
                  {datums.map((datum) => (
                    <SelectOption key={datum} value={datum}>
                      {datumVoluit(datum)}
                    </SelectOption>
                  ))}
                </Select>
              ) : (
                <Textbox type={type} autoComplete={autoComplete} {...gedeeld} />
              )}
            </FormField>
          );
        })}
        <Button type="submit" appearance="primary-action-button" disabled={isSubmitting}>
          {isSubmitting ? formulier.bezig : formulier.knop} <span aria-hidden="true">→</span>
        </Button>
      </form>
    </div>
  );
};
