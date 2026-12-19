export type Founder = {
  id: string;
  index: string;
  name: string;
  monogram: string;
  role: string;
  organisation: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  focus: string;
  /** Optional real portrait path once supplied (never an AI-generated image). */
  portrait?: string;
};

export const founders: Founder[] = [
  {
    id: "aditya-kumar-jha",
    index: "01",
    name: "Aditya Kumar Jha",
    monogram: "AKJ",
    role: "Co-Founder",
    organisation: "Vector Dynamics Aeroworks Private Limited",
    location: "Ranchi, Jharkhand, India",
    email: "aditya@vdaeroworks.com",
    phoneDisplay: "+91 9835680146",
    phoneHref: "tel:+919835680146",
    focus:
      "Leading Vector Dynamics Aeroworks Private Limited from Ranchi, India. Focused on developing indigenous mini jet propulsion systems and engine control electronics for unmanned aerospace platforms.",
  },
];

export const generalEnquiryEmail = "contact@vdaeroworks.com";
