/**
 * Logo – het logo van MijnInkomen
 *
 * Ontwerp van Isabella, op basis van een idee van de opdrachtgevers:
 * de M bestaat uit twee personen die elkaar een hand geven. De puntjes
 * op de i en de j zijn weggelaten, zodat alleen de twee hoofdjes opvallen.
 *
 * Het logo is een SVG (vector) in src/assets: het blijft op elk formaat scherp.
 * December: opnieuw opgebouwd uit het ontwerp van Isabella, met strakke randen
 * (de eerdere PNG had vage randjes). De oude PNG's staan nog in assets, maar worden niet meer gebruikt.
 *
 * Twee varianten:
 *   - "volledig" → de M met de rest van het woord (in de kop van de site)
 *   - "icoon"    → alleen de M, voor kleine plekken
 *
 * Toegankelijkheid: alt="MijnInkomen", zodat een schermlezer het logo
 * voorleest als het woord MijnInkomen.
 */
import logoVolledig from '../../assets/logo-mijninkomen.svg';
import logoIcoon from '../../assets/logo-icoon.svg';
import './Logo.css';

type LogoProps = {
  variant?: 'volledig' | 'icoon';
};

export function Logo({ variant = 'volledig' }: LogoProps) {
  if (variant === 'icoon') {
    return <img className="mijninkomen-logo mijninkomen-logo--icoon" src={logoIcoon} alt="MijnInkomen" />;
  }
  return <img className="mijninkomen-logo" src={logoVolledig} alt="MijnInkomen" />;
}
