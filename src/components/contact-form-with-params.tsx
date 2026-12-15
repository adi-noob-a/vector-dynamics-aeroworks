"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./contact-form";
import { productParamMap } from "@/lib/enquiry";

export function ContactFormWithParams() {
  const params = useSearchParams();
  const preset = productParamMap[params.get("product") ?? ""];
  return (
    <ContactForm
      key={preset ? preset.product : "none"}
      defaultEnquiryType={preset?.enquiryType}
      defaultProduct={preset?.product}
    />
  );
}
