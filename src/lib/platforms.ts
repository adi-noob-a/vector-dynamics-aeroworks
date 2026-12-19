export type MatrixValueKind = "fact" | "figure" | "placeholder" | "status";

export type PlatformColumn = {
  id: "as-100" | "as-20" | "ecu";
  code: string;
  name: string;
  shortName: string;
  kind: string;
  href: string;
  viewLabel: string;
  cta: { label: string; href: string };
};

export type MatrixRow = {
  key: string;
  values: readonly [
    { text: string; kind: MatrixValueKind },
    { text: string; kind: MatrixValueKind },
    { text: string; kind: MatrixValueKind },
  ];
};

export const platformMatrix: {
  columns: readonly [PlatformColumn, PlatformColumn, PlatformColumn];
  rows: readonly MatrixRow[];
} = {
  columns: [
    {
      id: "as-100",
      code: "01",
      name: "AS-100",
      shortName: "AS-100",
      kind: "Mini jet engine",
      href: "/engines/as-100",
      viewLabel: "View AS-100",
      cta: { label: "Enquire about AS-100", href: "/contact?product=as-100" },
    },
    {
      id: "as-20",
      code: "02",
      name: "AS-20",
      shortName: "AS-20",
      kind: "Mini jet engine",
      href: "/engines/as-20",
      viewLabel: "View AS-20",
      cta: { label: "Enquire about AS-20", href: "/contact?product=as-20" },
    },
    {
      id: "ecu",
      code: "03",
      name: "ECU Platforms",
      shortName: "ECU",
      kind: "Engine control units",
      href: "/ecu",
      viewLabel: "View ECU platforms",
      cta: { label: "Discuss an ECU requirement", href: "/contact?product=ecu" },
    },
  ],
  rows: [
    {
      key: "Thrust class",
      values: [
        { text: "1,000 N class", kind: "figure" },
        { text: "190 N class", kind: "figure" },
        { text: "Not applicable", kind: "placeholder" },
      ],
    },
    {
      key: "Category",
      values: [
        { text: "Mini jet engine development programme", kind: "fact" },
        { text: "Mini jet engine development programme", kind: "fact" },
        { text: "Engine control unit development", kind: "fact" },
      ],
    },
    {
      key: "Scope / variants",
      values: [
        { text: "Single engine programme", kind: "fact" },
        { text: "Single engine programme", kind: "fact" },
        { text: "Engine-specific · Configurable · Custom", kind: "fact" },
      ],
    },
    {
      key: "Intended for",
      values: [
        { text: "Multiple aircraft and propulsion applications, including unmanned aircraft", kind: "fact" },
        { text: "Smaller UAVs; UAV and drone manufacturers", kind: "fact" },
        { text: "Our own engine programmes and propulsion developers", kind: "fact" },
      ],
    },
    {
      key: "Development stage",
      values: [
        { text: "Prototype — in development", kind: "status" },
        { text: "Prototype — in development", kind: "status" },
        { text: "In development", kind: "status" },
      ],
    },
    {
      key: "Detailed specifications",
      values: [
        { text: "Available on technical enquiry", kind: "placeholder" },
        { text: "Available on technical enquiry", kind: "placeholder" },
        { text: "Discussed for each enquiry", kind: "placeholder" },
      ],
    },
    {
      key: "Dimensions and mass",
      values: [
        { text: "Not yet published", kind: "placeholder" },
        { text: "Not yet published", kind: "placeholder" },
        { text: "Not yet published", kind: "placeholder" },
      ],
    },
    {
      key: "Availability",
      values: [
        { text: "Not offered as a production unit", kind: "placeholder" },
        { text: "Not offered as a production unit", kind: "placeholder" },
        { text: "Not offered as a fixed product", kind: "placeholder" },
      ],
    },
  ],
};
