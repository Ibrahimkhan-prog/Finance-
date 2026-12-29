import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | PlansTrack" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      paragraphs={[
        "We collect what you send us: your name, phone number, email address, the coverage you are interested in and any message.",
        "We use it to reply, prepare quotes and follow up. We do not sell it. We share it only with insurers or service providers when needed for your request, or when the law requires it.",
        "Forms are delivered by a third-party service (Web3Forms). Some providers may process information outside Quebec.",
        "The person responsible for privacy is Huroon Ahmed. You can ask to see, correct or delete your information, or withdraw your consent.",
      ]}
    />
  );
}
