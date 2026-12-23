import LegalDocumentView from '../../components/common/LegalDocumentView';

const PRIVACY_FALLBACK = {
  title: 'Privacy Policy',
  lastUpdated: 'December 2026',
  intro:
    'Chahal Events values the trust you place in us when sharing your celebration plans and personal contact details. This Privacy Policy explains how we collect, use, store, and safeguard your information across our platform.',
  sections: [
    {
      heading: '1. Information We Collect',
      body: 'When you submit an event enquiry or create a client portal account, we collect details such as your full name, email address, phone number, event type, preferred date, guest count, estimated budget, and planning notes.',
    },
    {
      heading: '2. How We Use Your Information',
      body: 'Your information is used strictly to respond to enquiries, prepare customized event proposals, coordinate consultations, maintain your client account history, and notify our internal production team about new bookings.',
    },
    {
      heading: '3. Data Security & Storage',
      body: 'Account passwords are salted and hashed prior to storage. Enquiry records and profile details are stored securely in MongoDB Atlas with restricted administrative access.',
    },
    {
      heading: '4. Sharing & Third Parties',
      body: 'We never sell, rent, or trade your personal information. Relevant details are shared only with vetted partner venues, florists, or vendors with your consent as required to deliver your event.',
    },
    {
      heading: '5. Your Rights & Contact',
      body: 'You may update your profile details at any time in your account portal or email hello@chahalevents.in to request correction or deletion of your personal data.',
    },
  ],
};

export default function PrivacyPage() {
  return (
    <LegalDocumentView
      pageKey="privacy"
      eyebrow="Legal Disclosure"
      fallback={PRIVACY_FALLBACK}
    />
  );
}
