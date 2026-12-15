export type MediaKind = "cad-render" | "prototype-photo";

/**
 * Real product imagery. Leave as null until approved files exist.
 * Drop files into /public/products/<slug>/ and fill in the entry - see README.
 */
export type ProductMedia = {
  src: string;
  alt: string;
  kind: MediaKind;
  width: number;
  height: number;
};

export const mediaCaptions: Record<MediaKind, { label: string; note: string }> = {
  "cad-render": {
    label: "CAD render",
    note: "Digital design model. Not a photograph of physical hardware.",
  },
  "prototype-photo": {
    label: "Prototype photograph",
    note: "Development hardware. Not representative of a production unit.",
  },
};

export type Engine = {
  slug: "as-100" | "as-20";
  name: string;
  thrustClass: string;
  headline: string;
  summary: string;
  intro: string[];
  applications: { title: string; body: string }[];
  media: ProductMedia | null;
};

export const engines: Engine[] = [
  {
    slug: "as-100",
    name: "AS-100",
    thrustClass: "1,000 N",
    headline: "A 1,000 N class mini jet engine programme.",
    summary:
      "Our larger mini jet engine development programme, aimed at a range of aircraft and propulsion applications.",
    intro: [
      "AS-100 is a mini jet engine development programme in the 1,000 N thrust class. It is being developed for integrators who need compact jet propulsion across more than one type of aircraft or propulsion system.",
      "The engine is in prototype development. We will publish detailed technical data only once it has been measured and validated. Until then, we would rather tell you what we know than fill a page with numbers we cannot yet stand behind.",
    ],
    applications: [
      {
        title: "Unmanned aircraft",
        body: "Jet-powered unmanned platforms where a 1,000 N class engine fits the airframe and mission.",
      },
      {
        title: "Multiple aircraft types",
        body: "The programme is intended for use across several aircraft configurations rather than a single airframe.",
      },
      {
        title: "Propulsion applications",
        body: "Integrators and developers looking at compact jet propulsion beyond conventional airframes.",
      },
    ],
    media: null,
  },
  {
    slug: "as-20",
    name: "AS-20",
    thrustClass: "190 N",
    headline: "A 190 N class mini jet engine for smaller UAVs.",
    summary: "A compact mini jet engine development programme intended for smaller unmanned aerial vehicles.",
    intro: [
      "AS-20 is a smaller mini jet engine development programme in the 190 N thrust class, intended for smaller UAVs where jet propulsion has to fit in a compact airframe.",
      "Like AS-100, it is in prototype development. Specifications will be published as validation progresses, and we are happy to discuss your integration requirements now.",
    ],
    applications: [
      {
        title: "Smaller UAVs",
        body: "Compact unmanned aircraft that need jet propulsion in the 190 N thrust class.",
      },
      {
        title: "Platform developers",
        body: "UAV and drone manufacturers evaluating jet propulsion for new or upcoming airframes.",
      },
      {
        title: "Propulsion research",
        body: "Engineering teams exploring small-scale jet propulsion for unmanned systems.",
      },
    ],
    media: null,
  },
];

export function getEngine(slug: Engine["slug"]) {
  const engine = engines.find((e) => e.slug === slug);
  if (!engine) throw new Error("Unknown engine " + slug);
  return engine;
}

export const ecuOfferings = [
  {
    id: "ecu-engine-specific",
    index: "01",
    title: "Engine-specific ECU solutions",
    body: "Control units developed for a particular engine, matched to its operating logic rather than adapted from a generic controller.",
    points: [
      "Developed alongside a specific engine",
      "Control logic matched to that engine's behaviour",
      "Integration support for the target platform",
    ],
  },
  {
    id: "ecu-configurable",
    index: "02",
    title: "Configurable control platforms",
    body: "A configurable ECU platform that can be adapted to different engines and applications through configuration, not a ground-up redesign.",
    points: [
      "Common platform, configurable per application",
      "Shorter path from requirement to working controller",
      "Suited to developers running more than one engine",
    ],
  },
  {
    id: "ecu-custom",
    index: "03",
    title: "Custom ECU development",
    body: "Bespoke engine control development for your engine or propulsion system, built against your requirements.",
    points: [
      "Requirements-led engagement",
      "Hardware and firmware developed to your specification",
      "For propulsion developers and OEMs with specific needs",
    ],
  },
] as const;
