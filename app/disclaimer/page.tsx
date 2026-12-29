import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Disclaimer | PlansTrack" };

export default function Page() {
  return (
    <LegalPage
      title="Disclaimer"
      paragraphs={[
        "The information on this site is general. It is not financial, tax or legal advice.",
        "PlansTrack is not an insurance company. Rates and eligibility depend on the insurer and on underwriting, and nothing here is a guaranteed price.",
        "For help with an existing policy, contact the insurer that issued it.",
      ]}
    />
  );
}
