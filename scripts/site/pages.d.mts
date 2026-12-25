export const description: string;
export function parseGuide(guide: string): { title: string; rows: { need: string; use: string; links: { name: string; path: string }[]; module: string }[] }[];
export function buildSite(options: { base: string; guide: string }): Record<string, string>;
export function describeStorybook(html: string, base: string): string;
