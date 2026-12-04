import LegalPage from "../components/LegalPage";
import useSeo from "../hooks/useSeo";
import { termsSeo } from "../seo";

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By accessing or using https://swastikrealtygroup.com, you agree to be bound by these Terms & Conditions along with our Privacy Policy and Disclaimer. If you do not agree with any part of these terms, please discontinue using the website.",
  },
  {
    title: "Permitted Use of Website",
    points: [
      "You agree to use this website solely for lawful personal or prospective homebuyer enquiries.",
      "You must not attempt to disrupt website availability, bypass security or rate limits, scrape automated data, or submit false, misleading, or unauthorized contact details.",
      "By submitting an enquiry form, you confirm that the contact information provided belongs to you and is accurate.",
    ],
  },
  {
    title: "Intellectual Property Rights",
    body: "All trademarks, brand logos, project names, photographs, videos, floor plans, architectural artwork, text, and code on this website are the property of Swastik Realty Group or its licensors. No content may be copied, reproduced, republished, or used for commercial marketing without prior written permission from Swastik Realty Group.",
  },
  {
    title: "Project Specifications, Availability & Pricing",
    body: "Unit availability, configurations, amenities, specifications, and pricing displayed or discussed via enquiry are subject to revision without prior notice and are confirmed only at the time of formal allotment and execution of the Agreement for Sale.",
  },
  {
    title: "Enquiries & Channel Partners",
    body: "Enquiries submitted through our official website forms are handled directly by Swastik Realty Group's authorized sales and CRM teams. Swastik Realty Group is not responsible for unauthorized representations or promises made by unverified third parties.",
  },
  {
    title: "Indemnity & Limitation of Liability",
    body: "To the maximum extent permitted by law, Swastik Realty Group provides this website on an 'as is' and 'as available' basis and disclaims all implied warranties. You agree to indemnify Swastik Realty Group against claims arising from your misuse of the website or violation of these terms.",
  },
  {
    title: "Governing Law & Jurisdiction",
    body: "These Terms & Conditions are governed by the laws of India. Any disputes arising out of or in connection with the use of this website shall be subject to the exclusive jurisdiction of the competent courts in Pune / Pimpri-Chinchwad, Maharashtra.",
  },
];

export default function TermsandConditions() {
  useSeo(termsSeo);

  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="Terms governing access to and use of the Swastik Realty Group website, project materials, and online enquiry forms."
      sections={sections}
      activePath="/terms-and-conditions"
    />
  );
}
