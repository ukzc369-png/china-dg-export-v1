import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chemicalSampleGuide } from "../src/chemicalSampleArticle.ts";
import { batchCoaGuide } from "../src/batchCoaArticle.ts";
import { chemicalTrialOrderGuide } from "../src/chemicalTrialOrderArticle.ts";

// Render the same components that are used by visitors, with no CMS or
// browser requests. The browser replaces the static markup on startup.
export async function renderPublicRoutes(routes) {
  const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
  const rendered = new Map();
  try {
    const pages = await server.ssrLoadModule("/src/NewSiteApp.tsx");
    const { default: HomePage } = await server.ssrLoadModule("/src/HomePageApproved.tsx");
    const noop = () => {};
    rendered.set("/", renderToStaticMarkup(createElement(HomePage, {
      go: noop, lang: "en", setLang: noop, products: [], articles: [], onOpenArticle: noop,
    })));
    const components = {
      "/products": pages.Products,
      "/chemical-sourcing": pages.ChemicalSourcing,
      "/ru/chemical-sourcing": pages.RussianChemicalSourcing,
      "/export-support": pages.ExportSupport,
      "/insights": pages.Insights,
      "/contact": pages.Contact,
    };
    for (const route of routes) {
      const Component = components[route.path];
      if (Component) rendered.set(route.path, renderToStaticMarkup(createElement(Component, { lang: "en" })));
    }
    for (const slug of ["dimethyl-carbonate-supplier-china-export-guide", chemicalSampleGuide.slug, batchCoaGuide.slug, chemicalTrialOrderGuide.slug]) {
      rendered.set(`/insights/${slug}`, renderToStaticMarkup(createElement(pages.InsightArticle, { slug, lang: "en" })));
    }
  } finally {
    await server.close();
  }
  return rendered;
}
