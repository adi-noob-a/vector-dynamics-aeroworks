import { z } from "zod";

export const enquiryTypes = [
  "AS-100",
  "AS-20",
  "ECU solutions",
  "Investor enquiry",
  "Academic collaboration",
  "Government / defence enquiry",
  "Engineering collaboration",
  "Manufacturing partnership",
  "General enquiry",
] as const;

export const productOptions = [
  "AS-100 mini jet engine (1,000 N class)",
  "AS-20 mini jet engine (190 N class)",
  "Engine-specific ECU",
  "Configurable ECU platform",
  "Custom ECU development",
  "Not product-specific",
] as const;

/** Maps the ?product= query parameter used by CTAs to form defaults. */
export const productParamMap: Record<
  string,
  { enquiryType: (typeof enquiryTypes)[number]; product: (typeof productOptions)[number] }
> = {
  "as-100": { enquiryType: "AS-100", product: productOptions[0] },
  "as-20": { enquiryType: "AS-20", product: productOptions[1] },
  "ecu-engine-specific": { enquiryType: "ECU solutions", product: productOptions[2] },
  "ecu-configurable": { enquiryType: "ECU solutions", product: productOptions[3] },
  "ecu-custom": { enquiryType: "ECU solutions", product: productOptions[4] },
  ecu: { enquiryType: "ECU solutions", product: productOptions[2] },
  engineering: { enquiryType: "Engineering collaboration", product: productOptions[5] },
};

/** Maps the ?type= query parameter used by partner/stakeholder CTAs to form defaults. */
export const typeParamMap: Record<
  string,
  { enquiryType: (typeof enquiryTypes)[number]; product: (typeof productOptions)[number] }
> = {
  investor: { enquiryType: "Investor enquiry", product: productOptions[5] },
  academic: { enquiryType: "Academic collaboration", product: productOptions[5] },
  government: { enquiryType: "Government / defence enquiry", product: productOptions[5] },
  manufacturing: { enquiryType: "Manufacturing partnership", product: productOptions[5] },
};

export const enquirySchema = z.object({
  name: z.string({ error: "Please enter your full name." }).trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  company: z
    .string({ error: "This field is required." })
    .trim()
    .min(2, "Please enter your company or organisation.")
    .max(150, "Company name is too long."),
  email: z.string({ error: "Please enter a valid email address." }).trim().max(200, "Email is too long.").pipe(z.email("Please enter a valid email address.")),
  phone: z
    .string({ error: "This field is required." })
    .trim()
    .max(30, "Phone number is too long.")
    .regex(/^[+()\d\s.-]*$/, "Use digits, spaces and + ( ) - only.")
    .optional(),
  enquiryType: z.enum(enquiryTypes, { error: "Please choose an enquiry type." }),
  product: z.enum(productOptions, { error: "Please choose a product of interest." }),
  message: z
    .string({ error: "This field is required." })
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(5000, "Message is too long (5,000 characters maximum)."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
