import type { Metadata } from "next";
import { ContactPageContent } from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us | Start Your Power Platform Journey",
  description:
    "Book a consultation with our Power Platform experts. Get a free assessment for your automation and app development needs.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
