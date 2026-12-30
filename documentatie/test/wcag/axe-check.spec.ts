import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { bewaar, open, PAGINAS, slug } from './paginas';

/** Automatische check met axe op WCAG 2.0 en 2.1, niveau A en AA. */
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

for (const { naam, pad } of PAGINAS) {
  test(`axe: ${naam} (${pad})`, async ({ page }) => {
    await open(page, pad);
    const { violations, incomplete } = await new AxeBuilder({ page }).withTags(TAGS).analyze();

    bewaar(`axe-${slug(pad)}`, {
      naam,
      pad,
      violations: violations.map(({ id, impact, help, helpUrl, tags, nodes }) => ({
        id,
        impact,
        help,
        helpUrl,
        criteria: tags.filter((tag) => /^wcag\d{3,}$/.test(tag)),
        aantal: nodes.length,
        elementen: nodes.map(({ target, html, failureSummary }) => ({ target, html: html.slice(0, 200), failureSummary })),
      })),
      // "Incomplete" = axe kon het niet zeker zeggen; handmatig nakijken.
      nakijken: incomplete.map(({ id, help, nodes }) => ({
        id,
        help,
        aantal: nodes.length,
        elementen: nodes.map(({ target, html, any }) => ({ target, html: html.slice(0, 160), reden: any.map(({ message }) => message) })),
      })),
    });

    // Soft: de test gaat door en toont alle problemen per pagina.
    expect.soft(violations.map(({ id, impact, nodes }) => `${impact} ${id} (${nodes.length})`)).toEqual([]);
  });
}
