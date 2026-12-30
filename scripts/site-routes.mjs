import dmcQuoteGuide from "../src/dmc-quote-guide.json" with { type: "json" };
import { chemicalSampleGuide } from "../src/chemicalSampleArticle.ts";
import { batchCoaGuide } from "../src/batchCoaArticle.ts";
import { chemicalTrialOrderGuide } from "../src/chemicalTrialOrderArticle.ts";

export const productRoutes = [
  ["aniline", "Aniline", "62-53-3", "Amines"],
  ["cyclohexanone", "Cyclohexanone", "108-94-1", "Ketones"],
  ["dimethylformamide-dmf", "Dimethylformamide (DMF)", "68-12-2", "Amides"],
  ["glacial-acetic-acid-gaa", "Glacial Acetic Acid (GAA)", "64-19-7", "Organic Acids"],
  ["methylene-chloride-dcm", "Methylene Chloride (DCM)", "75-09-2", "Chlorinated Solvents"],
  ["trichloromethane-tcm", "Trichloromethane (Chloroform)", "67-66-3", "Chlorinated Solvents"],
  ["trichloroethylene-tce", "Trichloroethylene (TCE)", "79-01-6", "Chlorinated Solvents"],
  ["perchloroethylene-pce", "Perchloroethylene (PCE)", "127-18-4", "Chlorinated Solvents"],
  ["monoethanolamine-mea", "Monoethanolamine (MEA)", "141-43-5", "Amines"],
  ["diethanolamine-dea", "Diethanolamine (DEA)", "111-42-2", "Amines"],
  ["furfuryl-alcohol", "Furfuryl Alcohol", "98-00-0", "Alcohols"],
  ["toluene-diisocyanate-20-80-tdi-20-80", "Toluene Diisocyanate 80/20 (TDI)", "584-84-9", "Isocyanates"],
  ["propylene-glycol-pg", "Propylene Glycol (PG)", "57-55-6", "Alcohols"],
  ["2-ethylhexanol-2eh", "2-Ethylhexanol (2-EH)", "104-76-7", "Alcohols"],
  ["n-butanol-nba", "N-Butanol (NBA)", "71-36-3", "Alcohols"],
  ["dimethyl-carbonate-dmc", "Dimethyl Carbonate (DMC)", "616-38-6", "Carbonates"],
  ["formic-acid-85", "Formic Acid 85%", "64-18-6", "Organic Acids"],
  ["propionic-acid-pa", "Propionic Acid", "79-09-4", "Organic Acids"],
  ["acrylic-acid-aa", "Acrylic Acid", "79-10-7", "Organic Acids"],
  ["methacrylic-acid-maa", "Methacrylic Acid", "79-41-4", "Organic Acids"],
  ["styrene-sm", "Styrene Monomer", "100-42-5", "Chemical Intermediates"],
  ["phenol", "Phenol", "108-95-2", "Chemical Intermediates"],
  ["1-2-dichloroethane-edc", "1,2-Dichloroethane (EDC)", "107-06-2", "Chlorinated Solvents"],
  ["methanol", "Methanol", "67-56-1", "Alcohols"],
  ["toluene-tol", "Toluene", "108-88-3", "Aromatic Solvents"],
  ["acetone-ac", "Acetone", "67-64-1", "Ketones"],
  ["epichlorohydrin-ech", "Epichlorohydrin (ECH)", "106-89-8", "Chemical Intermediates"],
  ["vinyl-acetate-monomer-vam", "Vinyl Acetate Monomer (VAM)", "108-05-4", "Chemical Intermediates"],
  ["1-4-butanediol-bdo", "1,4-Butanediol (BDO)", "110-63-4", "Alcohols"],
  ["butyl-cellosolve-bcs", "Butyl Cellosolve (BCS)", "111-76-2", "Glycol Ethers"],
  ["isobutanol-iba", "Isobutanol (IBA)", "78-83-1", "Alcohols"],
  ["methylcyclohexane-mch", "Methylcyclohexane (MCH)", "108-87-2", "Hydrocarbon Solvents"],
  ["triethylamine-tea", "Triethylamine (TEA)", "121-44-8", "Amines"],
  ["xylene", "Xylene", "1330-20-7", "Aromatic Solvents"],
].map(([slug, name, cas, category]) => ({ slug, name, cas, category }));

export const coreRoutes = [
  { path: "/", seoTitle: "China Chemical Sourcing Agent | Supplier & Export Review", title: "China Chemical Sourcing Agent and Export Coordinator", description: "Independent chemical sourcing support in China. Compare suppliers, specifications, SDS, COA, packing and export feasibility before requesting a quote.", heading: "China Chemical Sourcing Agent and Export Coordinator", links: [["/chemical-sourcing", "Review chemical sourcing support"], ["/products", "Browse chemical products"], ["/contact", "Discuss your requirement"]] },
  { path: "/products", title: "Chemicals Sourced from China", description: "Browse chemicals that can be reviewed for supplier, specification, availability, packing and export feasibility.", heading: "Chemicals I Can Help You Source from China", links: [["/export-support", "View export support"], ["/contact", "Ask about a product"]] },
  { path: "/about", title: "Independent Chemical Sourcing Coordinator in Shandong", description: "Learn how an independent coordinator connects overseas buyers with reviewed chemical supply and qualified export-service resources.", heading: "Your Local Chemical Sourcing Coordinator in Shandong", links: [["/chemical-sourcing", "Chemical sourcing"], ["/contact", "Contact me"]] },
  { path: "/chemical-sourcing", seoTitle: "Chemical Procurement Services China | Supplier Sourcing & Export Review", title: "Chemical Procurement and Supplier Sourcing Services in China", description: "Independent chemical procurement and supplier sourcing in China: compare supplier identity, specifications, TDS, SDS, batch COA, packing, prices and export feasibility.", heading: "Chemical Procurement and Supplier Sourcing Services in China", alternates: [["en", "https://chinachemexport.com/chemical-sourcing"], ["ru", "https://chinachemexport.com/ru/chemical-sourcing"], ["x-default", "https://chinachemexport.com/chemical-sourcing"]], links: [["/ru/chemical-sourcing", "Русская версия"], ["/products/dimethyl-carbonate-dmc", "Review DMC sourcing"], ["/products/trichloromethane-tcm", "Review chloroform sourcing"], ["/products/methylene-chloride-dcm", "Review DCM sourcing"], ["/contact", "Send product, specification, quantity and destination"]], prerenderSections: [{ heading: "What the procurement review covers", paragraphs: ["Suitable supply channels are compared on the same commercial and technical basis before a workable option is presented."], bullets: ["Supplier identity, producer and current availability", "Specification, TDS, SDS and current batch COA", "Quantity, packing, lead time, Incoterm and payment terms", "Labels, export documents, destination and carrier feasibility"] }, { heading: "Independent coordination", paragraphs: ["ChinaChemExport is not a manufacturer or inventory marketplace. The producer, contracting seller, exporter and licensed operating parties are confirmed separately for each transaction."] }], faqs: [["What does a chemical sourcing agent in China do?", "The coordinator screens supply options against the buyer's product, specification, quantity, packing and destination; reviews supplier and document information; normalizes commercial terms; and checks export feasibility."], ["Is ChinaChemExport a chemical broker or manufacturer?", "Neither. ChinaChemExport is an independent sourcing and export coordination service. The producer, contracting seller, exporter and licensed operating parties are confirmed for the specific inquiry."], ["What information is needed for a chemical procurement review?", "Send the product name and CAS, application or target specification, quantity, packing preference, destination country or port, timing and required documents."]] },
  { path: "/ru/chemical-sourcing", seoTitle: "Поставка химической продукции из Китая в Россию | ChinaChemExport", title: "Поставка химической продукции из Китая в Россию", description: "Поиск и проверка поставщиков химической продукции в Китае для российских покупателей: спецификация, SDS, COA, упаковка, коммерческие условия и возможность отгрузки.", heading: "Поставка химической продукции из Китая в Россию", lang: "ru", alternates: [["ru", "https://chinachemexport.com/ru/chemical-sourcing"], ["en", "https://chinachemexport.com/chemical-sourcing"], ["x-default", "https://chinachemexport.com/chemical-sourcing"]], links: [["/ru/products/aniline", "Анилин из Китая в Россию"], ["/ru/insights/aniline-inquiry-checklist-china-russia", "Как подготовить запрос на анилин"], ["/insights/chemical-sourcing-china-russia-documents-shipping-guide", "Руководство по документам и отгрузке в Россию"], ["/chemical-sourcing", "English version"], ["/contact", "Отправить запрос"]] },
  { path: "/ru/products/aniline", seoTitle: "Анилин из Китая в Россию | CAS 62-53-3", title: "Поставка анилина из Китая в Россию", description: "Проверка поставки анилина CAS 62-53-3 из Китая в Россию: спецификация, SDS, COA партии, упаковка, UN 1547 и возможность отгрузки.", heading: "Поставка анилина из Китая в Россию", lang: "ru", alternates: [["ru", "https://chinachemexport.com/ru/products/aniline"], ["en", "https://chinachemexport.com/products/aniline"], ["x-default", "https://chinachemexport.com/products/aniline"]], links: [["/ru/insights/aniline-inquiry-checklist-china-russia", "Что указать в запросе на анилин"], ["/ru/insights/aniline-sds-coa-specification-review", "Проверка SDS, COA и спецификации"], ["/ru/insights/aniline-packing-dangerous-goods-shipping-russia", "Упаковка и оценка перевозки"], ["/ru/chemical-sourcing", "Поставка химической продукции из Китая"], ["/contact?product=Aniline%20CAS%2062-53-3", "Отправить запрос на анилин"]], prerenderSections: [{ heading: "Что проверяется перед предложением", paragraphs: ["Для сопоставимого предложения необходимо подтвердить применение, требуемую спецификацию, количество, упаковку, российский пункт назначения и состав документов."], bullets: ["Анилин, CAS 62-53-3", "Спецификация или TDS", "Актуальный SDS и COA партии", "Количество, упаковка и Incoterm"] }, { heading: "Классификация и упаковка", paragraphs: ["Анилин обычно идентифицируется как UN 1547, класс 6.1, группа упаковки II. Актуальный SDS, совместимость упаковки, маркировка, требования перевозчика и доступный маршрут проверяются для фактической поставки."] }, { heading: "Ответственность импортёра", paragraphs: ["Российский импортёр и его таможенный представитель подтверждают код ТН ВЭД, разрешительные документы, маркировку и условия ввоза конкретного продукта. Наличие, цена и перевозка не гарантируются до проверки заявки."] }] },
  { path: "/export-support", title: "Chemical Export Support from China", description: "Coordinate qualified repacking, inspection, dangerous-goods documents, customs declaration, vessel booking and port follow-up.", heading: "Chemical Export Support from Preparation to Shipment", links: [["/products", "Browse products"], ["/contact", "Request an export review"]] },
  { path: "/shandong-supply-base", title: "Shandong Chemical Supply Base", description: "A buyer-focused introduction to chemical sourcing from Shandong's petrochemical supply base and regional export-service resources.", heading: "Sourcing Chemicals from Shandong's Petrochemical Supply Base", links: [["/insights", "Read buyer guides"], ["/contact", "Discuss a requirement"]] },
  { path: "/insights", seoTitle: "Chemical Sourcing Guides | Supplier Documents & Shipping", title: "Chemical Sourcing Guides for Industrial Buyers", description: "Buyer guides for sourcing chemicals from China: supplier checks, SDS, COA, specifications, packing, prices, dangerous-goods documents and shipping preparation.", heading: "Chemical Sourcing Guides for Industrial Buyers", links: [["/insights/wholesale-chemical-supplier-documents-checklist", "Review the supplier document checklist"], ["/insights/dimethyl-carbonate-supplier-china-export-guide", "Review the DMC supplier guide"], ["/ru/chemical-sourcing", "Review Russian sourcing support"], ["/chemical-sourcing", "Review chemical sourcing support"], ["/contact", "Contact our export team"]] },
  { path: "/contact", title: "Submit a Chemical Sourcing Requirement", description: "Send your product, specification, quantity, packaging and destination requirements for a transaction-specific supply and export review.", heading: "Tell Me What You Need to Source", links: [["/products", "Browse products"], ["/export-support", "Review export support"]] },
  { path: "/dangerous-goods", title: "Dangerous Goods Chemical Export", description: "Review dangerous-goods packaging, documentation, declaration and shipping coordination for chemical exports from China.", heading: "Dangerous Goods Chemical Export", links: [["/export-support", "Export support"], ["/contact", "Request a review"]] },
  { path: "/privacy", title: "Privacy Policy", description: "Privacy policy for ChinaChemExport website visitors and inquiry submissions.", heading: "Privacy Policy", links: [["/", "Home"], ["/contact", "Contact us"]] },
  { path: "/terms", title: "Terms of Use", description: "Terms governing use of the ChinaChemExport website and its informational content.", heading: "Terms of Use", links: [["/", "Home"], ["/contact", "Contact us"]] },
  { path: "/cookies", title: "Cookie Policy", description: "Information about cookies and analytics used on the ChinaChemExport website.", heading: "Cookie Policy", links: [["/privacy", "Privacy policy"], ["/contact", "Contact us"]] },
].map((route) => route.path === "/chemical-sourcing" ? {
  ...route,
  seoTitle: "Chemical Sourcing Agent China | Supplier & Document Review",
  title: "Chemical Sourcing Agent and Supplier Review in China",
  description: "Find and compare chemical suppliers in China with independent review of supplier identity, specifications, SDS, COA, packing, prices and export feasibility.",
  heading: "Chemical Sourcing Agent and Supplier Review in China",
  prerenderSections: [...route.prerenderSections, {
    heading: "Example: when two supplier quotes are not comparable",
    paragraphs: ["If two quotes use the same product name but only one identifies the requested grade and named delivery point, ask for both details in writing before comparing price. The review separates confirmed terms from open questions."],
  }],
} : route.path === "/ru/chemical-sourcing" ? {
  ...route,
  prerenderSections: [{
    heading: "Пример: когда два предложения нельзя сравнивать по цене",
    paragraphs: ["Если только в одном предложении указаны требуемая марка и точное место поставки, запросите эти данные письменно до сравнения цены. По итогам проверки вы получите список подтверждённых условий и открытых вопросов."],
  }],
} : route.path === "/" ? {
  ...route,
  links: [...route.links, ["/insights", "Read buyer guides"], ["/export-support", "Explore export support"], ["/ru/chemical-sourcing", "Russian sourcing support"], ...productRoutes.filter(({ slug }) => ["xylene", "methylene-chloride-dcm", "trichloromethane-tcm", "aniline", "dimethyl-carbonate-dmc", "acetone-ac"].includes(slug)).map(({ slug, name }) => [`/products/${slug}`, name])],
} : route.path === "/insights" ? {
  ...route,
  prerenderSections: [{
    heading: "Find a guide for your buying task",
    paragraphs: ["Check supplier documents before approval, use the DMC worksheet to compare offers on the same terms, or prepare a sourcing inquiry for Russia with the Russian-language guide."],
  }],
} : route);

export const insightRouteDetails = [
  [chemicalTrialOrderGuide.slug, chemicalTrialOrderGuide.title.en, chemicalTrialOrderGuide.seoDescription.en],
  [batchCoaGuide.slug, batchCoaGuide.title.en, batchCoaGuide.seoDescription.en],
  [chemicalSampleGuide.slug, chemicalSampleGuide.title.en, chemicalSampleGuide.seoDescription.en],
  ["wholesale-chemical-supplier-documents-checklist", "Wholesale Chemical Supplier Documents | Buyer Checklist", "Review the SDS, TDS, batch COA, supplier identity, packing documents, labels and shipment information a wholesale chemical supplier should provide before purchase."],
  ["chemical-sourcing-china-russia-documents-shipping-guide", "Chemical Sourcing from China to Russia: Documents & Shipping Guide", "A practical checklist for Russian industrial buyers reviewing Chinese chemical suppliers, specifications, SDS, COA, packing, payment terms and shipment feasibility."],
  ["xylene-china-kenya-export-cif-mombasa-guide", "Xylene from China to Kenya: Mombasa Export Guide", "A buyer-focused guide to mixed xylene specifications, drum packing, FOB Qingdao, CIF Mombasa and Kenya import preparation."],
  ["white-oil-liquid-paraffin-durban-import-specification-guide", "White Oil Supplier China: Flexibag & Durban Import Guide", "Compare China white oil and liquid paraffin suppliers, viscosity and flash point specifications, batch documents, Flexibag packing and Durban import requirements."],
  ["chemical-export-service-china-supplier-price-document-guide", "Chemical Export Service China: Compare Suppliers, Prices and Documents", "A practical guide to comparing Chinese chemical suppliers, current pricing, TDS, SDS, COA, export packing and shipment feasibility before quotation."],
  ["how-to-export-dichloromethane-from-china", "How to Export Dichloromethane from China", "A practical guide to dichloromethane sourcing, documents, packaging and dangerous-goods shipping from China."],
  ["one-stop-chemical-export-compliance-services-from-china", "One-stop Chemical Export Compliance Services from China", "How chemical buyers can coordinate sourcing, compliance documents, packaging and export shipping through one workflow."],
  ["inland-port-chemical-export-services-china", "Inland Port Chemical Export Services in China", "How inland-port warehousing, consolidation, repacking and customs coordination support chemical exports from China."],
  ["dongying-strategic-gateway-chemical-exports-china", "Dongying: A Strategic Gateway for Chemical Exports from China", "An introduction to Dongying's petrochemical supply base and its role in chemical sourcing and export coordination."],
  ["factory-to-port-chemical-export-compliance-workflow-china", "Factory-to-Port Chemical Export Compliance Workflow", "A step-by-step overview of supplier checks, specifications, documents, packaging and port execution for chemical exports."],
  ["how-to-export-dangerous-goods-from-china", "How to Export Dangerous Goods from China", "A buyer-focused guide to dangerous-goods classification, packaging, labels, declarations and shipping from China."],
  ["dimethyl-carbonate-supplier-china-export-guide", "Dimethyl Carbonate Supplier China | DMC COA & Packing", "Review China dimethyl carbonate (DMC) suppliers by grade, CAS 616-38-6, current price basis, batch COA, SDS, packing, lead time and export feasibility."],
  ["dimethyl-carbonate-vietnam-china-supplier-guide", "DMC Supplier China to Vietnam | Packing & Import Guide", "A Vietnam-focused DMC sourcing guide covering supplier review, specification, drum or ISO tank packing, documents, importer checks and shipment coordination."],
  ["methylene-chloride-india-dcm-msds-china-supply-guide", "Methylene Chloride China to India | MSDS & Packing", "Source methylene chloride from China to India with specification, MSDS, batch COA, UN packing, importer and shipment-route checks before quotation."],
  ["chloroform-supplier-china-vietnam-import-guide", "Chloroform China to Vietnam | SDS, COA & Shipping", "Source chloroform from China to Vietnam with grade, SDS, batch COA, UN 1888 packing, precursor controls, importer and carrier checks before quotation."],
].map(([slug, title, description]) => ({
  kind: "insight",
  slug,
  path: `/insights/${slug}`,
  title,
  description,
  heading: title,
  links: [["/insights", "More export insights"], ["/contact", "Request a supply review"]],
}));

const insightLinksBySlug = {
  "chemical-sourcing-china-russia-documents-shipping-guide": [
    ["/ru/chemical-sourcing", "Русская версия страницы услуг"],
    ["/products/dimethyl-carbonate-dmc", "Review DMC product details"],
    ["/insights/wholesale-chemical-supplier-documents-checklist", "Review the supplier document checklist"],
    ["/contact", "Send a Russia sourcing requirement"],
  ],
  "wholesale-chemical-supplier-documents-checklist": [
    ["/chemical-sourcing", "Review chemical sourcing support"],
    ["/export-support", "Review export support"],
    ["/insights/dimethyl-carbonate-supplier-china-export-guide", "See a DMC supplier review example"],
    ["/contact", "Send a sourcing requirement"],
  ],
  "xylene-china-kenya-export-cif-mombasa-guide": [
    ["/products/xylene", "View Xylene product details"],
    ["/chemical-sourcing", "Review chemical sourcing support"],
    ["/contact", "Request a Xylene supply review"],
  ],
  "white-oil-liquid-paraffin-durban-import-specification-guide": [
    ["/chemical-sourcing", "Review chemical sourcing support"],
    ["/export-support", "Review export support"],
    ["/products", "Browse chemical products"],
    ["/contact", "Request a white oil supply review"],
  ],
  "chemical-export-service-china-supplier-price-document-guide": [
    ["/chemical-sourcing", "Review chemical sourcing support"],
    ["/export-support", "Review export support"],
    ["/contact", "Send a chemical sourcing requirement"],
  ],
  "dimethyl-carbonate-supplier-china-export-guide": [
    ["/chemical-sourcing", "Independent chemical sourcing and supplier review"],
    ["/products/dimethyl-carbonate-dmc", "View Dimethyl Carbonate product details"],
    ["/insights/wholesale-chemical-supplier-documents-checklist", "Review the supplier document checklist"],
    ["/insights/dimethyl-carbonate-vietnam-china-supplier-guide", "Read the DMC Vietnam supply guide"],
    ["/contact", "Request a DMC supply review"],
  ],
  "dimethyl-carbonate-vietnam-china-supplier-guide": [
    ["/products/dimethyl-carbonate-dmc", "View Dimethyl Carbonate product details"],
    ["/insights/dimethyl-carbonate-supplier-china-export-guide", "Read the DMC China export guide"],
    ["/contact", "Request a DMC supply review"],
  ],
  "methylene-chloride-india-dcm-msds-china-supply-guide": [
    ["/products/methylene-chloride-dcm", "View Methylene Chloride product details"],
    ["/insights/how-to-export-dichloromethane-from-china", "Read the DCM export compliance guide"],
    ["/contact", "Request a DCM supply review"],
  ],
  "how-to-export-dichloromethane-from-china": [
    ["/products/methylene-chloride-dcm", "View Methylene Chloride product details"],
    ["/insights/methylene-chloride-india-dcm-msds-china-supply-guide", "Read the DCM India supply guide"],
    ["/contact", "Request a DCM supply review"],
  ],
  "chloroform-supplier-china-vietnam-import-guide": [
    ["/products/trichloromethane-tcm", "View Chloroform product details"],
    ["/dangerous-goods", "Review dangerous-goods export support"],
    ["/contact", "Request a chloroform supply review"],
  ],
};

for (const route of insightRouteDetails) {
  route.links = insightLinksBySlug[route.slug] ?? route.links;
  if ([
    "wholesale-chemical-supplier-documents-checklist",
    "white-oil-liquid-paraffin-durban-import-specification-guide",
    "dimethyl-carbonate-supplier-china-export-guide",
    "dimethyl-carbonate-vietnam-china-supplier-guide",
    "methylene-chloride-india-dcm-msds-china-supply-guide",
    "chloroform-supplier-china-vietnam-import-guide",
  ].includes(route.slug)) route.seoTitle = route.title;
  if (route.slug === "dimethyl-carbonate-supplier-china-export-guide") {
    route.dateModified = "2026-12-01";
    route.prerenderSections = dmcQuoteGuide.en.map(([heading, paragraph]) => ({ heading, paragraphs: [paragraph] }));
  }
  if (route.slug === chemicalTrialOrderGuide.slug) {
    route.datePublished = chemicalTrialOrderGuide.datePublished;
    route.image = chemicalTrialOrderGuide.coverImage;
  }
  if (route.slug === batchCoaGuide.slug) {
    route.datePublished = batchCoaGuide.datePublished;
    route.image = batchCoaGuide.coverImage;
  }
  if (route.slug === chemicalSampleGuide.slug) {
    route.datePublished = chemicalSampleGuide.datePublished;
    route.image = chemicalSampleGuide.coverImage;
    route.links.push(
      ["/insights/wholesale-chemical-supplier-documents-checklist", "Review the supplier document checklist"],
    );
  }
  if (route.slug === "wholesale-chemical-supplier-documents-checklist") {
    route.author = "Evan Cole";
    route.datePublished = "2026-11-06";
    route.image = "/page-assets/batch-document-review-v1.webp";
    route.faqs = [
      ["What documents should a wholesale chemical supplier provide?", "A useful review normally starts with supplier identity, product specification or TDS, current SDS, a representative or batch COA, packing details and transaction-specific shipping information."],
      ["Is an SDS enough to approve a chemical supplier?", "No. An SDS describes safety and transport information, but it does not prove current availability, batch quality, contracting identity or shipment readiness."],
      ["Should the COA be from the actual batch?", "For final release, the buyer should request a COA tied to the supplied batch. A sample COA is useful for preliminary comparison but is not final batch evidence."],
    ];
  }
  if (route.slug === "chemical-sourcing-china-russia-documents-shipping-guide") {
    route.author = "Evan Cole";
    route.datePublished = "2026-11-14";
    route.image = "/blog/chemical-sourcing-china-russia-cover.jpg";
    route.faqs = [
      ["What should a Russian buyer send before requesting a chemical quotation from China?", "Send the chemical name and CAS, intended use, target specification, quantity, packing, destination city or terminal, preferred Incoterm, delivery window and required documents."],
      ["Is an SDS and sample COA enough to approve a China chemical supplier?", "No. They are useful for preliminary review, but the buyer should also verify the contracting party, agreed specification, current batch evidence, packing, payment basis and shipment feasibility."],
      ["Can every chemical be shipped from China to Russia through the same route?", "No. Product classification, packing, carrier acceptance, border or port handling and Russian import requirements must be reviewed for the actual cargo and route."],
    ];
    route.prerenderSections = [
      {
        heading: "Start with the exact product requirement",
        paragraphs: ["A useful inquiry identifies the chemical by name and CAS, then adds the intended use and the limits that matter to the buyer's process. Trade names and headline purity values are not enough for an executable comparison."],
        bullets: ["Product name and CAS number", "Application and target specification", "Quantity and packing", "Russian destination and delivery window"],
      },
      {
        heading: "Review the supplier and batch documents",
        paragraphs: ["Check the producer, contracting party and exporter roles. Compare the supplier specification, current SDS and batch COA against the same offered grade, and confirm which documents are preliminary and which will be tied to the shipped batch."],
      },
      {
        heading: "Confirm packing, payment and route before treating a quote as final",
        paragraphs: ["Packing compatibility, cargo classification, carrier acceptance, Incoterm, currency, payment beneficiary and destination handling can materially change the offer. These items should be aligned for the actual transaction rather than assumed from a website description."],
      },
    ];
  }
  if (route.slug === "xylene-china-kenya-export-cif-mombasa-guide") {
    route.author = "Evan Cole";
    route.datePublished = "2026-10-14";
    route.image = "/blog/xylene-kenya-export-guide-cover.png";
    route.faqs = [
      ["Is mixed xylene the same as every product sold as Xylene?", "No. Composition and quality limits vary by grade and producer, so confirm the TDS and COA."],
      ["Can 180 kg drums be used instead of 170 kg drums?", "Only after the buyer confirms the change because drum size affects loading and final net quantity."],
      ["Who buys marine insurance under FOB Qingdao?", "The buyer normally arranges the main carriage and insurance under FOB, subject to the agreed contract."],
    ];
  }
  if (route.slug === "white-oil-liquid-paraffin-durban-import-specification-guide") {
    route.author = "Evan Cole";
    route.datePublished = "2026-10-09";
    route.image = "/blog/white-oil-durban-import-guide-cover.png";
    route.faqs = [
      ["Is white oil the same as liquid paraffin?", "The names can overlap in trade, but grade, CAS, specification and intended use must be confirmed from current documents."],
      ["Can white oil be shipped in a Flexibag?", "Potentially, subject to product compatibility, liner, carrier, terminal and destination requirements."],
      ["What documents should a Durban buyer request?", "Confirm the transaction-specific set, commonly including TDS, SDS, batch COA, invoice, packing list and bill of lading."],
    ];
  }
  if (route.slug === "chemical-export-service-china-supplier-price-document-guide") {
    route.author = "Evan Cole";
    route.datePublished = "2026-10-20";
    route.image = "/blog/chemical-export-service-china-guide-cover.png";
    route.faqs = [
      ["Can a China chemical export service guarantee the lowest price?", "No. Suppliers and prices must be compared on the same specification, packing, quantity, Incoterm and shipment basis."],
      ["Which documents should be checked before quotation?", "Review the current TDS, SDS, batch COA and any route-specific dangerous-goods or packing documents."],
      ["What should a buyer send for a useful review?", "Send the product and CAS, specification, quantity, packing, destination port, Incoterm, schedule and required documents."],
    ];
  }
  if (route.slug === "chloroform-supplier-china-vietnam-import-guide") {
    route.author = "Evan Cole";
    route.datePublished = "2026-09-05";
    route.image = "/blog/chloroform-vietnam-cover.webp";
    route.faqs = [
      ["Is chloroform the same as trichloromethane?", "Yes. Chloroform is the common name for trichloromethane, CAS 67-66-3, molecular formula CHCl3."],
      ["What is the UN number for chloroform?", "Chloroform is commonly identified as UN 1888, Class 6.1, Packing Group III. Shipment-specific documents must still be checked."],
      ["Can chloroform be exported from China to Vietnam?", "A potential shipment requires review of Chinese precursor-chemical controls, current Vietnamese import obligations and carrier acceptance."],
      ["What is required for a chloroform quotation?", "Provide specification, stabilizer requirement, quantity, packing, destination, importer and final-user details, end use, documents and shipment window."],
    ];
  }
}

export const insightRoutes = insightRouteDetails.map(({ slug }) => slug);

export const russianAnilineClusterRoutes = [
  {
    slug: "aniline-inquiry-checklist-china-russia",
    path: "/ru/insights/aniline-inquiry-checklist-china-russia",
    title: "Что указать в запросе на анилин из Китая",
    seoTitle: "Запрос на анилин из Китая | Чек-лист для России",
    description: "Какие данные нужны российскому покупателю для сопоставимого предложения по анилину CAS 62-53-3: спецификация, объём, упаковка, место назначения и документы.",
    heading: "Что указать в запросе на анилин из Китая",
    lang: "ru",
    author: "Evan Cole",
    datePublished: "2026-11-23",
    image: "/product-images/aniline-62-53-3.webp",
    links: [["/ru/products/aniline", "Страница поставки анилина"], ["/ru/insights/aniline-sds-coa-specification-review", "Проверка SDS, COA и спецификации"], ["/ru/insights/aniline-packing-dangerous-goods-shipping-russia", "Упаковка и перевозка анилина"], ["/ru/chemical-sourcing", "Поставка химической продукции из Китая"], ["/contact?product=Aniline%20CAS%2062-53-3", "Отправить запрос"]],
    prerenderSections: [{ heading: "Идентифицируйте продукт и применение", paragraphs: ["Укажите анилин, CAS 62-53-3, конечное промышленное применение и критические показатели спецификации."], bullets: ["Применение и требуемая марка", "Планируемый объём", "Упаковка", "Город или терминал назначения"] }, { heading: "Назовите коммерческие и документальные требования", paragraphs: ["Для сравнимого предложения нужны Incoterm, желаемый срок и перечень документов для технической, импортной и транспортной проверки."] }],
    faqs: [["Можно ли запросить только ориентировочную цену?", "Можно, но она не подтверждает наличие, согласованную спецификацию, упаковку или возможность маршрута."], ["Нужно ли предоставлять полную спецификацию?", "Желательно указать критические показатели или приложить ранее принятый COA как основу сравнения."], ["Кто подтверждает требования ввоза в Россию?", "Российский импортёр и его таможенный представитель подтверждают применимые требования для конкретного продукта."]],
  },
  {
    slug: "aniline-sds-coa-specification-review",
    path: "/ru/insights/aniline-sds-coa-specification-review",
    title: "Как проверить SDS, COA и спецификацию анилина",
    seoTitle: "SDS и COA анилина | Проверка документов",
    description: "Как сопоставить спецификацию, актуальный SDS и COA партии анилина CAS 62-53-3 до согласования китайского источника и заказа.",
    heading: "Как проверить SDS, COA и спецификацию анилина",
    lang: "ru",
    author: "Evan Cole",
    datePublished: "2026-11-23",
    image: "/product-images/aniline-62-53-3.webp",
    links: [["/ru/products/aniline", "Страница поставки анилина"], ["/ru/insights/aniline-inquiry-checklist-china-russia", "Чек-лист запроса на анилин"], ["/ru/insights/aniline-packing-dangerous-goods-shipping-russia", "Упаковка и перевозка анилина"], ["/contact?product=Aniline%20CAS%2062-53-3", "Отправить запрос"]],
    prerenderSections: [{ heading: "Документы выполняют разные функции", paragraphs: ["Спецификация задаёт требования, SDS описывает безопасность и транспортную информацию, а COA показывает результаты образца или партии. Один документ не заменяет другой."] }, { heading: "Проверьте связь COA с предлагаемой партией", paragraphs: ["Для предварительного сравнения подходит представительский COA. Перед выпуском товара нужен документ, связанный с фактической партией."], bullets: ["Номер и дата партии", "Результаты и единицы", "Методы испытаний", "Соответствие согласованным пределам"] }],
    faqs: [["Достаточно ли SDS для одобрения анилина?", "Нет. SDS не подтверждает качество партии, договорную сторону, наличие или готовность груза."], ["Можно ли использовать образец COA?", "Да, для предварительного сравнения. Перед выпуском следует запросить COA предлагаемой партии."], ["Почему TDS и COA отличаются?", "TDS описывает марку или пределы, а COA содержит фактические результаты образца или партии."]],
  },
  {
    slug: "aniline-packing-dangerous-goods-shipping-russia",
    path: "/ru/insights/aniline-packing-dangerous-goods-shipping-russia",
    title: "Упаковка и оценка перевозки анилина в Россию",
    seoTitle: "Перевозка анилина в Россию | Упаковка и документы",
    description: "Что проверить по упаковке, маркировке, документам опасного груза и маршруту анилина UN 1547 до согласования предложения для России.",
    heading: "Упаковка и оценка перевозки анилина в Россию",
    lang: "ru",
    author: "Evan Cole",
    datePublished: "2026-11-23",
    image: "/product-images/aniline-62-53-3.webp",
    links: [["/ru/products/aniline", "Страница поставки анилина"], ["/ru/insights/aniline-inquiry-checklist-china-russia", "Чек-лист запроса на анилин"], ["/ru/insights/aniline-sds-coa-specification-review", "Проверка SDS, COA и спецификации"], ["/ru/chemical-sourcing", "Поставка химической продукции из Китая"], ["/contact?product=Aniline%20CAS%2062-53-3", "Отправить запрос"]],
    prerenderSections: [{ heading: "Классификацию подтверждают для фактического груза", paragraphs: ["Анилин обычно идентифицируется как UN 1547, класс 6.1, группа упаковки II. Для сделки данные повторно проверяют по актуальному SDS и требованиям ответственных сторон."] }, { heading: "Упаковка является частью предложения", paragraphs: ["Материал и вместимость тары, масса нетто и брутто, закрытие, паллетирование, маркировка и приёмка перевозчиком влияют на исполнимость и стоимость."] }, { heading: "Маршрут нельзя гарантировать заранее", paragraphs: ["Возможность перевозки зависит от фактической классификации, количества, упаковки, перевозчика, терминалов, периода и российского места назначения."] }],
    faqs: [["Можно ли заранее гарантировать маршрут анилина?", "Нет. Маршрут подтверждается для фактического груза, упаковки, периода и места назначения."], ["Почему упаковка влияет на цену?", "Она меняет загрузку, число мест, обработку, маркировку и доступные варианты перевозки."], ["Кто подтверждает российские импортные требования?", "Российский импортёр и его представитель подтверждают применимые требования к ввозу и приёмке."]],
  },
].map((route) => ({ ...route, kind: "insight" }));
