/** The product's name, which the catalogue's tab titles and sidebar show instead of Storybook's. */
export const PRODUCT = "@gemmasol/ui";

/**
 * Storybook writes the tab title as "Actions / Button - Primary ⋅ Storybook", with no option to
 * change it. This gives "Actions / Button / Primary | @gemmasol/ui"; a docs page drops its name
 * ("Docs", or the title repeated): "Introduction | @gemmasol/ui".
 */
export function productTitle(title: string): string {
  if (!title.endsWith("Storybook")) return title;
  const match = /^(.*) - (.*) ⋅ Storybook$/.exec(title);
  if (!match) return title === "Storybook" ? PRODUCT : `${title.replace(/ ⋅ Storybook$/, "")} | ${PRODUCT}`;
  const [, path, name] = match as unknown as [string, string, string];
  const page = name === "Docs" || path.split(" / ").at(-1) === name ? path : `${path} / ${name}`;
  return `${page} | ${PRODUCT}`;
}
