/**
 * The static pages published beside Storybook, which search engines and AI agents can read without
 * running it: the components and their use cases, development and maintenance, sitemap.xml and llms.txt.
 */
import { sections, useCases } from "./content.mjs";

const EMAIL = "contact@gemmasol.cv";
const MAINTAINER = { name: "Maxwell", email: "hello@maxwellsr.com", site: "https://maxwellsr.com" };
const maintainerLinks = `${MAINTAINER.name}, <a href="mailto:${MAINTAINER.email}">${MAINTAINER.email}</a>, <a href="${MAINTAINER.site}">maxwellsr.com</a>`;
const REPOSITORY = "https://github.com/Gemmasol/gemmasol-ui";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Desenvolvimento e manutenção de software")}`;

export const description = "Sistema de design da GEMMASOL: componentes React acessíveis, casos de uso, e desenvolvimento e manutenção de software em Cabo Verde.";

/** The shared image (.storybook/brand/og-image.png, from scripts/og-image) and the card that shows it large. */
const shareImage = (base) => `<meta property="og:image" content="${base}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="@gemmasol/ui, sistema de design da GEMMASOL: componentes React acessíveis, em português europeu.">
<meta property="og:site_name" content="GEMMASOL">
<meta property="og:locale" content="pt_PT">
<meta name="twitter:card" content="summary_large_image">`;

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The guide's tables, by section. */
export function parseGuide(guide) {
  const parsed = [];
  for (const line of guide.split("\n")) {
    if (line.startsWith("## ")) parsed.push({ title: line.slice(3).trim(), rows: [] });
    if (!line.startsWith("| ") || line.startsWith("| I need") || line.startsWith("| ---")) continue;
    const cells = line.slice(2, -2).split(" | ");
    const links = [...cells[1].matchAll(/\[`(\w+)`\]\((\?path=[^)]+)\)/g)].map(([, name, path]) => ({ name, path }));
    parsed.at(-1).rows.push({ need: cells[0], use: cells[1], links, module: cells.at(-1).replaceAll("`", "") });
  }
  return parsed.filter((section) => section.rows.length > 0);
}

function page({ base, path, title, summary, body }) {
  const url = `${base}${path}`;
  return `<!doctype html>
<html lang="pt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(summary)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(summary)}">
<meta property="og:url" content="${url}">
${shareImage(base)}
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<link rel="stylesheet" href="../site.css">
</head>
<body>
<header>
<a class="brand" href="../">@gemmasol/ui</a>
<nav aria-label="Principal">
<a href="../componentes/">Componentes</a>
<a href="../desenvolvimento/">Desenvolvimento e manutenção</a>
<a href="../">Catálogo</a>
</nav>
</header>
<main>
${body}
</main>
<footer>
<p><a href="https://gemmasol.cv">GEMMASOL</a>, Cabo Verde · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${REPOSITORY}">Código no GitHub</a> (Apache 2.0)</p>
<p>Responsável pela manutenção: ${maintainerLinks}</p>
</footer>
</body>
</html>
`;
}

function componentsPage(base, guide) {
  const body = parseGuide(guide)
    .map((section) => {
      const rows = section.rows
        .map((row) => {
          const names = row.links.map(({ name, path }) => `<a href="../${escape(path)}">${name}</a>`).join(", ");
          return `<li><h3>${escape(useCases[row.links[0].name])}</h3><p>${names} <code>@gemmasol/ui/${row.module}</code></p></li>`;
        })
        .join("\n");
      return `<h2>${sections[section.title]}</h2>\n<ul class="cases">\n${rows}\n</ul>`;
    })
    .join("\n");
  return page({
    base,
    path: "componentes/",
    title: "Componentes React e casos de uso | @gemmasol/ui",
    summary: "O que se pode construir com o @gemmasol/ui: formulários, tabelas, gráficos, navegação e blocos para sites, por caso de uso.",
    body: `<h1>Componentes e casos de uso</h1>
<p class="lead">Encontre o que precisa de fazer e veja o componente a funcionar no catálogo. São componentes React 19, com textos em português europeu e acessibilidade verificada.</p>
${body}
<p class="action"><a class="button" href="${MAILTO}">Fale connosco sobre o seu projeto</a></p>`,
  });
}

function servicesPage(base) {
  return page({
    base,
    path: "desenvolvimento/",
    title: "Desenvolvimento e manutenção de software em Cabo Verde | GEMMASOL",
    summary: "A GEMMASOL desenvolve, integra e mantém software para empresas em Cabo Verde. Contacte contact@gemmasol.cv.",
    body: `<h1>Desenvolvimento e manutenção de software</h1>
<p class="lead">A GEMMASOL é uma empresa de tecnologia de Cabo Verde que desenvolve, integra e evolui software para empresas.</p>
<h2>O que fazemos</h2>
<ul class="cases">
<li><h3>Desenvolvimento à medida</h3><p>Aplicações web e sites construídos para a forma como a sua organização trabalha.</p></li>
<li><h3>Integração</h3><p>Ligação do novo software aos sistemas que já usa.</p></li>
<li><h3>Manutenção e evolução</h3><p>Correções, atualizações e novas funcionalidades depois da entrega.</p></li>
</ul>
<h2>Com que base</h2>
<p>Os nossos produtos, como o <a href="https://medular.cv">Medular</a>, partilham o sistema de design <a href="../componentes/">@gemmasol/ui</a>: componentes prontos, acessíveis e em português.</p>
<h2>Contacto</h2>
<p>GEMMASOL: <a href="mailto:${EMAIL}">${EMAIL}</a>, <a href="https://gemmasol.cv">gemmasol.cv</a></p>
<p>Responsável pela manutenção do @gemmasol/ui: ${maintainerLinks}</p>
<p class="action"><a class="button" href="${MAILTO}">Escrever para ${EMAIL}</a></p>`,
  });
}

function llms(base, guide) {
  const list = parseGuide(guide)
    .map((section) => {
      const rows = section.rows.map((row) => `- ${row.need}: ${row.use.replace(/\]\(\?path=/g, `](${base}?path=`)} from \`@gemmasol/ui/${row.module}\``);
      return `## ${section.title}\n\n${rows.join("\n")}`;
    })
    .join("\n\n");
  return `# @gemmasol/ui

> The design system of GEMMASOL (Cabo Verde): React 19 components on Radix and Tailwind CSS 4, following IBM Carbon v11, with built-in texts in European Portuguese. Apache 2.0.

The package is not in a registry: build it from the source at ${REPOSITORY}.

GEMMASOL develops, integrates and maintains software for businesses: ${EMAIL}, ${base}desenvolvimento/

Maintainer: ${MAINTAINER.name}, ${MAINTAINER.email}, ${MAINTAINER.site}

${list}
`;
}

/** Every file of the site, by its path under `base` (the public address, ending in "/"). */
export function buildSite({ base, guide }) {
  const urls = ["", "componentes/", "desenvolvimento/"].map((path) => `<url><loc>${base}${path}</loc></url>`).join("\n");
  return {
    "componentes/index.html": componentsPage(base, guide),
    "desenvolvimento/index.html": servicesPage(base),
    "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    "llms.txt": llms(base, guide),
  };
}

/** Storybook's own page gets a title, a description and, without JavaScript, links to the pages. */
export function describeStorybook(html, base) {
  const title = "@gemmasol/ui: componentes React e sistema de design | GEMMASOL";
  const head = `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${base}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${base}">
${shareImage(base)}`;
  const links = `<noscript><h1>@gemmasol/ui</h1><p>${description}</p><p><a href="componentes/">Componentes e casos de uso</a> · <a href="desenvolvimento/">Desenvolvimento e manutenção</a> · <a href="mailto:${EMAIL}">${EMAIL}</a></p><p>Responsável pela manutenção: ${maintainerLinks}</p></noscript>`;
  if (!/<title>[^<]*<\/title>/.test(html) || !html.includes("<body>")) throw new Error("Storybook's index.html changed: no <title> or <body> to describe.");
  return html.replace(/<title>[^<]*<\/title>/, () => head).replace("<body>", () => `<body>\n${links}`);
}
