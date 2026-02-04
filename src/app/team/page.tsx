import type { Metadata } from "next";
import { TeamPageContent } from "./TeamPageContent";

export const metadata: Metadata = {
  title: "Our Team | Certified Power Platform Experts",
  description:
    "Meet our Microsoft-certified Power Platform specialists. Proven expertise in Power Apps, Power Automate, Power BI, and Dataverse.",
};

export default function TeamPage() {
  return <TeamPageContent />;
}
