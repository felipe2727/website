import type { Metadata } from "next";
import { ServicesPageContent } from "./ServicesPageContent";

export const metadata: Metadata = {
  title: "Services | Power Apps, Automation & BI",
  description:
    "Custom Power Apps, workflow automation, BI dashboards & Copilot integration. End-to-end Microsoft low-code solutions for enterprise transformation.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
