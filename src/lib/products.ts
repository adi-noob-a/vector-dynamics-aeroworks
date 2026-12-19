export type MediaKind = "illustrative" | "cad-render" | "prototype-photo";

/**
 * Product imagery registry. Every product currently points at an illustrative
 * studio concept (kind: "illustrative"). When real CAD renders or prototype
 * photographs arrive, replace src/alt and set kind to "cad-render" or
 * "prototype-photo" — the caption changes automatically.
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
  code: string;
  fig: string;
  name: string;
  thrustClass: string;
  intendedFor: string;
  headline: string;
  summary: string;
  intro: string[];
  applications: { title: string; body: string }[];
  media: ProductMedia;
};

export const engines: Engine[] = [
  {
    slug: "as-100",
    code: "01",
    fig: "FIG. 02",
    name: "AS-100",
    thrustClass: "1,000 N",
    intendedFor: "Multiple aircraft and propulsion applications, including unmanned aircraft",
    headline: "A 1,000 N class mini jet engine programme.",
    summary:
      "Our larger mini jet engine development programme, aimed at a range of aircraft and propulsion applications.",
    intro: [
      "AS-100 is a mini jet engine development programme in the 1,000 N thrust class. It is being developed for integrators who need compact jet propulsion across more than one type of aircraft or propulsion system.",
      "The engine is in prototype development. We will publish detailed technical data only once it has been measured and validated. Until then, we would rather tell you what we know than fill a page with numbers we cannot yet stand behind.",
    ],
    applications: [
      {
        title: "Multiple aircraft applications",
        body: "The programme is intended for more than one aircraft application, rather than a single airframe.",
      },
      {
        title: "Propulsion applications",
        body: "Compact jet propulsion for integrators and developers working on propulsion systems beyond one airframe type.",
      },
      {
        title: "Unmanned aircraft",
        body: "Including jet-powered unmanned platforms where a 1,000 N class engine fits the airframe and mission.",
      },
    ],
    media: {
      src: "/images/as100-illustrative.webp",
      alt: "Illustrative concept of a compact turbojet engine (AS-100 programme)",
      kind: "illustrative",
      width: 1600,
      height: 1200,
    },
  },
  {
    slug: "as-20",
    code: "02",
    fig: "FIG. 03",
    name: "AS-20",
    thrustClass: "190 N",
    intendedFor: "Smaller UAVs; UAV and drone manufacturers",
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
        title: "UAV and drone manufacturers",
        body: "Manufacturers evaluating jet propulsion for smaller unmanned airframes, new or upcoming.",
      },
    ],
    media: {
      src: "/images/as20-illustrative.webp",
      alt: "Illustrative concept of a compact turbojet engine for smaller UAVs (AS-20 programme)",
      kind: "illustrative",
      width: 1600,
      height: 1200,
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

export type SiteImage = { src: string; alt: string; width: number; height: number; caption?: string };

export const siteImages = {
  heroBg: {
    src: "/images/hero-bg.webp",
    srcMobile: "/images/hero-bg-1280.webp",
    alt: "Machined dark-titanium micro-turbojet intake cowling and compressor rotor blades against a midnight-navy studio backdrop (illustrative)",
    width: 1920,
    height: 1080,
    caption: "Illustrative imagery",
  },
  ecu: {
    src: "/images/ecu-illustrative.webp",
    alt: "Illustrative concept of a CNC-milled anodized graphite aerospace engine control unit enclosure with circular multi-pin connectors",
    width: 1600,
    height: 1200,
    caption: "Illustrative concept — not the actual product",
  },
  propulsionArchitecture: {
    src: "/images/propulsion-architecture.svg",
    alt: "Architectural schematic of a single-spool turbojet gas path (Intake, Compressor, Combustor, Turbine, Exhaust) coupled to a closed-loop Engine Control Unit for sensing, control logic, and actuation",
    width: 1200,
    height: 560,
    caption: "Illustrative engineering schematic — generic propulsion architecture, not a product drawing",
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
    alt: "Precision machining of a titanium turbine impeller rotor (illustrative)",
    width: 1600,
    height: 1066,
    caption: "Illustrative imagery",
  },
  airflow: {
    src: "/images/rd-airflow.webp",
    alt: "Dark-field aerodynamic streamline visualization around a machined titanium micro-turbojet intake profile (illustrative)",
    width: 1600,
    height: 1066,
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
