export type MediaKind = "illustrative" | "cad-render" | "prototype-photo";

/**
 * Product imagery registry. Every product currently points at a brand-kit
 * illustrative visual (kind: "illustrative"). When real CAD renders or prototype
 * photographs arrive, replace src/alt and set kind to "cad-render" or
 * "prototype-photo" - the caption changes automatically. See README.
 */
export type ProductMedia = {
  src: string;
  alt: string;
  kind: MediaKind;
  width: number;
  height: number;
};

export const mediaCaptions: Record<MediaKind, { label: string; note: string }> = {
  illustrative: {
    label: "Illustrative concept",
    note: "Illustrative concept — not the actual product",
  },
  "cad-render": {
    label: "CAD render",
    note: "Digital design model. Not a photograph of physical hardware.",
  },
  "prototype-photo": {
    label: "Photograph of prototype",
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
  media: ProductMedia;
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
    media: {
      src: "/images/as100-illustrative.webp",
      alt: "Illustrative concept of a small turbojet engine (AS-100 programme)",
      kind: "illustrative",
      width: 1280,
      height: 720,
    },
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
    media: {
      src: "/images/as20-illustrative.webp",
      alt: "Illustrative concept of a compact turbojet engine (AS-20 programme)",
      kind: "illustrative",
      width: 1280,
      height: 720,
    },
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

/** Site imagery registry (brand kit). Alt text and captions follow MANIFEST.md exactly. */
export type SiteImage = { src: string; alt: string; width: number; height: number; caption?: string };

export const siteImages = {
  heroBg: {
    src: "/images/hero-bg.webp",
    srcMobile: "/images/hero-bg-1280.webp",
    alt: "Close-up of titanium turbine blades in dark blue light (illustrative)",
    width: 1920,
    height: 1080,
    caption: "Illustrative imagery",
  },
  ecu: {
    src: "/images/ecu-illustrative.webp",
    alt: "Illustrative concept of an engine control unit and its circuit board",
    width: 1280,
    height: 720,
    caption: "Illustrative concept — not the actual product",
  },
  engineSchematic: {
    src: "/images/engine-schematic.svg",
    alt: "Generic single-spool turbojet architecture schematic: inlet, compressor, combustor, turbine, exhaust nozzle",
    width: 1600,
    height: 720,
    caption: "Illustrative schematic — generic architecture, not a product drawing",
  },
  ecuArchitecture: {
    src: "/images/ecu-architecture.svg",
    alt: "Generic engine control unit block diagram: sensor inputs, control unit, actuator outputs",
    width: 1600,
    height: 720,
    caption: "Illustrative block diagram — not a product specification",
  },
  machining: {
    src: "/images/rd-machining.webp",
    alt: "Precision machining of a turbine wheel (illustrative)",
    width: 1280,
    height: 720,
    caption: "Illustrative imagery",
  },
  airflow: {
    src: "/images/rd-airflow.webp",
    alt: "Abstract airflow streamlines through a ring-shaped turbine geometry (illustrative)",
    width: 1280,
    height: 720,
    caption: "Illustrative imagery — abstract visualisation, not simulation or test data",
  },
  visionSky: {
    src: "/images/bg-vision-sky.webp",
    alt: "",
    width: 1920,
    height: 1080,
    caption: "Illustrative imagery",
  },
} as const;

export const bg = {
  titanium: { src: "/images/bg-titanium.webp" },
} as const;
