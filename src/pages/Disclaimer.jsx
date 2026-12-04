import LegalPage from "../components/LegalPage";
import useSeo from "../hooks/useSeo";
import { disclaimerSeo } from "../seo";

const sections = [
  {
    title: "General Information Only — Not an Offer",
    body: "All information, project descriptions, layouts, photographs, animations, and specifications published on https://swastikrealtygroup.com are provided solely for general informational purposes. Nothing on this website constitutes a legal offer, solicitation, warranty, or binding commitment by Swastik Realty Group. Every allotment, booking, or sale is governed strictly by the terms of the executed Agreement for Sale and official project documentation.",
  },
  {
    title: "Artistic Impressions & Visual Representations",
    body: "Architectural renders, perspectives, landscaping visuals, interior photographs, amenities, fixtures, and teaser campaign imagery (including Coming Soon and Dear Pune previews) are artistic impressions intended to convey a broad design vision. Actual finishes, dimensions, elevations, flora, and specifications may vary depending on site conditions, material availability, and statutory approvals.",
  },
  {
    title: "Upcoming & Pre-Launch Developments",
    body: "Any reference to upcoming or 'Coming Soon' developments (including codename campaigns where full project details are not yet disclosed) is purely conceptual and exploratory. No bookings, allotments, or monetary advances are solicited or accepted for unregistered upcoming phases until all requisite statutory permissions and MahaRERA registration are obtained.",
  },
  {
    title: "RERA & Statutory Compliance",
    body: "Swastik Realty Group endeavours to comply with the Real Estate (Regulation and Development) Act, 2016 (RERA) and Maharashtra Real Estate Regulatory Authority (MahaRERA) guidelines. Registered project details, sanctioned plans, carpet areas, and official disclosures can be verified on the official MahaRERA portal (maharera.mahaonline.gov.in) or inspected directly at our Pimpri-Chinchwad Head Office / project sales lounge prior to making any purchase decision.",
  },
  {
    title: "No Professional Advice & Independent Verification",
    body: "Content on this website should not be treated as legal, financial, tax, or investment advice. Prospective buyers and visitors are encouraged to independently verify all project specifications, carpet areas, pricing, payment schedules, and approvals directly with our authorized sales team before entering into any transaction.",
  },
  {
    title: "Third-Party Links & External Platforms",
    body: "This website includes links and embeds pointing to external platforms such as Google Maps, YouTube, Facebook, Instagram, LinkedIn, and our StrategicERP career application portal. Swastik Realty Group does not control and is not responsible for the availability, accuracy, or practices of third-party websites.",
  },
  {
    title: "Limitation of Liability",
    body: "While we take reasonable care to keep website information accurate and up to date, Swastik Realty Group shall not be liable for any direct, indirect, incidental, or consequential loss arising from reliance on website content, temporary service interruptions, or technical errors.",
  },
];

export default function Disclaimer() {
  useSeo(disclaimerSeo);

  return (
    <LegalPage
      title="Disclaimer"
      subtitle="Important disclosures regarding project visuals, specifications, pre-launch previews, and RERA compliance on the Swastik Realty Group website."
      sections={sections}
      activePath="/disclaimer"
    />
  );
}
