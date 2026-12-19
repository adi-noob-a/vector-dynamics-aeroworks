"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./contact-form";
import { productParamMap, typeParamMap } from "@/lib/enquiry";

export function ContactFormWithParams() {
  const params = useSearchParams();
  const typeParam = (params.get("type") ?? "").toLowerCase();
  const productParam = (params.get("product") ?? "").toLowerCase();
  const preset = typeParamMap[typeParam] ?? productParamMap[productParam];
  return (
    <ContactForm
      key={preset ? preset.enquiryType + ":" + preset.product : "none"}
      defaultEnquiryType={preset?.enquiryType}
      defaultProduct={preset?.product}
    />
  );
}
