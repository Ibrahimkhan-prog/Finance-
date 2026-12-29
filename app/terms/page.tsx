import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms of Service | PlansTrack" };

export default function Page() {
  return (
    <LegalPage
      title="Terms of Service"
      paragraphs={[
        "PlansTrack is run by Huroon Ahmed, an independent insurance advisor serving Quebec.",
        "This website offers insurance advice and quote requests only. We do not sell products, take orders or process payments or refunds through this site.",
        "Using this site or sending a form does not put any coverage in place. Coverage starts only when an insurer approves an application and issues a policy, and the policy wording decides what is covered.",
      ]}
    />
  );
}
