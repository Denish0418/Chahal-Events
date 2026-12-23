import LegalDocumentView from '../../components/common/LegalDocumentView';

const TERMS_FALLBACK = {
  title: 'Terms & Conditions',
  lastUpdated: 'December 2026',
  intro:
    'Welcome to Chahal Events. By accessing this website, submitting an event enquiry, or engaging our planning and production services, you agree to the following terms and conditions.',
  sections: [
    {
      heading: '1. Enquiries & Proposals',
      body: 'Submitting an online enquiry expresses interest and does not constitute a confirmed booking. Event dates are only reserved after a written service agreement is signed and the agreed booking retainer is received.',
    },
    {
      heading: '2. Pricing & Payment Milestones',
      body: 'Price ranges displayed on our website are indicative starting estimates. Final pricing depends on venue, guest count, decor scope, artist selection, and production complexity, detailed in your custom proposal.',
    },
    {
      heading: '3. Client Accounts & Acceptable Use',
      body: 'You are responsible for maintaining the confidentiality of your account credentials and ensuring enquiry details submitted under your profile are accurate and lawful.',
    },
    {
      heading: '4. Cancellations & Rescheduling',
      body: 'Rescheduling requests are subject to venue, vendor, and team availability. Specific cancellation timelines and third-party vendor refund terms are governed by your signed event agreement.',
    },
    {
      heading: '5. Intellectual Property',
      body: 'All design concepts, 3D renders, event photographs, brand assets, and written content presented by Chahal Events remain our intellectual property and may not be reproduced without prior written permission.',
    },
  ],
};

export default function TermsPage() {
  return (
    <LegalDocumentView
      pageKey="terms"
      eyebrow="Service Agreement"
      fallback={TERMS_FALLBACK}
    />
  );
}
