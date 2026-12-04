import LegalPage from "../components/LegalPage";
import useSeo from "../hooks/useSeo";
import { privacySeo } from "../seo";

const sections = [
  {
    title: "Information We Collect",
    body: "When you browse https://swastikrealtygroup.com or submit an enquiry through our Contact Us, project enquiry, or pre-launch Coming Soon forms, we collect only the details you voluntarily provide or standard technical data generated during your visit:",
    points: [
      "Contact and enquiry details: full name, 10-digit mobile number, email address, subject, message, and communication consent.",
      "Technical and usage data: page URLs visited, referral source, browser/device type, and session identifiers used to measure website performance and prevent duplicate enquiry submissions.",
      "Career applications: if you apply for a role listed on our Careers page, your application is submitted through our recruitment portal hosted on StrategicERP Cloud.",
    ],
  },
  {
    title: "How We Use Your Information",
    points: [
      "To respond to your enquiries, arrange site visits, and share project details, brochures, pricing, or availability for Swastik Realty Group developments in Pune and Pimpri-Chinchwad.",
      "To send priority pre-launch or campaign updates when you explicitly opt in on pages such as our Coming Soon or Dear Pune enquiry forms.",
      "To improve website navigation, campaign attribution, and enquiry response times.",
      "We do not sell, rent, or trade your personal information to third-party data brokers or unrelated marketers.",
    ],
  },
  {
    title: "Communication & DND Consent",
    body: "By submitting your contact details and ticking the consent checkbox on our enquiry forms, you authorize Swastik Realty Group and its authorized sales/CRM representatives to contact you via phone call, SMS, WhatsApp, or email regarding our projects and services, even if your mobile number is registered under the National Do Not Call (NDNC / DND) registry. You may withdraw this consent or opt out of promotional updates at any time.",
  },
  {
    title: "Service Providers & Data Processing",
    body: "To receive, store, and respond to your enquiries reliably, we use trusted third-party technology providers strictly for operational and analytics purposes:",
    points: [
      "Customer Relationship Management (CRM): Lead and contact submissions are recorded in our StrategicERP Cloud CRM system to manage follow-ups and site visits.",
      "Email & Lead Notifications: Enquiry notifications are routed to our official team email via FormSubmit, and campaign leads may also be logged in internal Google Sheets records.",
      "Analytics & Advertising Measurement: We use Google Tag Manager and Google Analytics (GA4) to understand website traffic, and Meta domain verification to support authorized social media campaigns.",
    ],
  },
  {
    title: "Cookies & Browser Storage",
    body: "Our website and embedded analytics tools use cookies and browser sessionStorage to remember essential session state (such as preventing duplicate form conversion events) and measure aggregated visitor trends. You can disable or clear cookies anytime through your browser settings, though some analytics features may be affected.",
  },
  {
    title: "Data Security & Retention",
    body: "Enquiry submissions are transmitted over HTTPS and accessible only to authorized Swastik Realty Group personnel for customer support, sales coordination, and statutory compliance. We retain enquiry records for as long as needed to fulfill the purpose for which they were collected or as required under applicable Indian laws.",
  },
  {
    title: "Your Rights & Opt-Out Requests",
    body: "Under applicable Indian data protection principles, including the Digital Personal Data Protection Act, 2023, you may request access to, correction of, or deletion of your personal information, or withdraw your consent to be contacted. Please write to admin@srgpune.in or sales@srgpune.in, or call our Head Office at 020-66662246 during business hours (Monday – Saturday, 9:30 AM – 6:00 PM IST).",
  },
  {
    title: "Policy Updates",
    body: "Swastik Realty Group may update this Privacy Policy periodically to reflect changes in our practices, technology providers, or legal requirements. Any updates will be published on this page with a revised update date.",
  },
];

export default function PrivacyPolicy() {
  useSeo(privacySeo);

  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How Swastik Realty Group collects, uses, and safeguards personal information shared through our website and project enquiry forms."
      intro="Swastik Realty Group respects your privacy and is committed to protecting the personal data you share with us when exploring our residential developments in Pune and Pimpri-Chinchwad."
      sections={sections}
      activePath="/privacy-policy"
    />
  );
}
