/**
 * Privacy Policy + Terms and Conditions text: Axiant Partners' live axiantpartners.com documents
 * (2026-12-22), adapted to name The Restaurant Owners Guide (therestaurantownersguide.com) as the website covered, operated by Axiant Partners.
 * Also the lead-form consent wording (Axiant match.html), the ONE place it lives on this site.
 * Inline HTML is trusted, static, and authored here only.
 */

export type LegalBlock =
  | { type: 'h2'; html: string }
  | { type: 'p'; html: string }
  | { type: 'ul'; items: string[] };

export const LEGAL_LAST_UPDATED = 'December 22, 2026';
export const LEGAL_DATE_ISO = '2026-12-22';
export const PRIVACY_PATH = '/privacy-policy';
export const TERMS_PATH = '/terms-and-conditions';

/** Lead-form consent (required box). Rendered by LeadConsent.tsx. */
export const LEAD_CONSENT_TERMS_HTML = "I agree to the The Restaurant Owners Guide <a href=\"/privacy-policy\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions\" target=\"_blank\">Terms and Conditions</a>, and I consent to receive calls from Axiant Partners at the phone number I provided, including through automated technology, about my inquiry and financing options. Consent is not a condition of any purchase.";
/** Lead-form consent (separate, optional SMS box). Rendered by LeadConsent.tsx. */
export const LEAD_CONSENT_SMS_HTML = "(Optional) I agree to receive SMS text messages from Axiant Partners at the phone number provided about my financing request, application status and next steps. Consent is not a condition of any purchase. Msg &amp; data rates may apply. Msg frequency varies. Reply STOP to opt out, HELP for help. See our <a href=\"/privacy-policy\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions\" target=\"_blank\">Terms</a>.";

export const LEAD_CONSENT_PARTNER_HTML = "(Optional) I agree that Axiant Partners' lending partners and marketing partners, including lead buyers, may call and text me at the phone number I provided about financing and other products and services, including with autodialed calls, automated text messages, and prerecorded or artificial voice messages. Consent is not a condition of any purchase. Msg &amp; data rates may apply. Msg frequency varies. Reply STOP to a partner's text to opt out. See our <a href=\"/privacy-policy\" target=\"_blank\">Privacy Policy</a> and <a href=\"/terms-and-conditions\" target=\"_blank\">Terms</a>.";

export const PRIVACY_BLOCKS: LegalBlock[] = [
  {
    "type": "h2",
    "html": "1. Introduction"
  },
  {
    "type": "p",
    "html": "Axiant Partners (\"we,\" \"our,\" or \"us\") operates The Restaurant Owners Guide (therestaurantownersguide.com) and is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use The Restaurant Owners Guide and our business financing services."
  },
  {
    "type": "h2",
    "html": "2. Information We Collect"
  },
  {
    "type": "p",
    "html": "We collect information that you provide directly to us, including:"
  },
  {
    "type": "ul",
    "items": [
      "Personal identification information (name, email address, phone number)",
      "Business information (company name, industry, years in business)",
      "Financial information (loan amount requested, annual revenue, credit score range)",
      "Any other information you choose to provide in your application"
    ]
  },
  {
    "type": "h2",
    "html": "3. How We Use Your Information"
  },
  {
    "type": "p",
    "html": "We use the information we collect for various business and commercial purposes, including but not limited to:"
  },
  {
    "type": "ul",
    "items": [
      "Matching your business with appropriate lending institutions and financial service providers",
      "Communicating with you about your loan application, our services, and third-party offers that may be of interest",
      "Providing customer support and responding to your inquiries",
      "Improving our services, developing new features, and conducting business analytics",
      "Creating user profiles, conducting market research, and developing commercial insights",
      "Generating revenue through data licensing, sharing arrangements, and commercial partnerships",
      "Marketing and advertising our services and those of our partners, affiliates, and business associates",
      "Complying with legal obligations and protecting our rights and business interests"
    ]
  },
  {
    "type": "h2",
    "html": "4. Information Sharing and Disclosure"
  },
  {
    "type": "p",
    "html": "We may share, transfer, license, or otherwise disclose your information to third parties for various business and commercial purposes, including but not limited to:"
  },
  {
    "type": "ul",
    "items": [
      "<strong>Lending Partners and Financial Service Providers:</strong> We share your application information with financial institutions, lending partners, credit providers, and other financial service entities that we believe may be a good match for your business loan needs or may offer related financial products and services.",
      "<strong>Business Partners and Affiliates:</strong> We may share your information with our business partners, affiliates, subsidiaries, and other entities with whom we have business relationships for purposes including marketing, lead generation, business development, and the provision of complementary services.",
      "<strong>Data Brokers and Marketing Partners:</strong> We may share, license, or sell your information, including your name, email address, and telephone number, to third-party data brokers, marketing companies, advertising networks, and other commercial entities for purposes including targeted advertising, market research, analytics, and lead generation.",
      "<strong>Service Providers and Vendors:</strong> We may share information with third-party service providers, vendors, contractors, and agents who perform services on our behalf, including but not limited to data processing, analytics, customer service, payment processing, and technology services.",
      "<strong>Business Transfers:</strong> In the event of a merger, acquisition, reorganization, bankruptcy, or sale of assets, your information may be transferred as part of the business transaction to the acquiring entity or successor organization.",
      "<strong>Commercial and Marketing Purposes:</strong> We may use and share your information for our own commercial purposes, including but not limited to developing and marketing products and services, conducting market research, creating user profiles, and generating revenue through data licensing and sharing arrangements.",
      "<strong>Legal Requirements:</strong> We may disclose information if required by law, legal process, court order, or in response to valid requests by public authorities, regulatory bodies, or law enforcement agencies."
    ]
  },
  {
    "type": "p",
    "html": "By using our services, you acknowledge and consent to the sharing, licensing, and potential sale of your information as described herein. We do not provide you with the ability to opt-out of all information sharing, and your continued use of our services constitutes acceptance of these practices."
  },
  {
    "type": "h2",
    "html": "5. SMS/Text Messaging and Mobile Opt-In Consent"
  },
  {
    "type": "p",
    "html": "When you provide your telephone number to Axiant Partners — for example, by submitting a form on our website or otherwise requesting that we contact you — you agree that Axiant Partners and the service providers acting on our behalf may call you at that number, including through automatic telephone dialing systems and prerecorded or artificial voice messages, for purposes such as responding to your inquiry, servicing your application, and providing status updates."
  },
  {
    "type": "p",
    "html": "<strong>Text messages are sent only to people who opt in.</strong> Providing your phone number alone does not sign you up for SMS/MMS text messages. We send text messages only if you separately check the optional SMS consent box on our forms (or otherwise expressly agree to receive texts). Text messages relate to your financing request, such as confirming receipt, application status, next steps, and coordinating a call with a financing specialist. <strong>Consent to receive text messages is not a condition of any purchase or of receiving our services.</strong>"
  },
  {
    "type": "p",
    "html": "Message frequency varies. Message and data rates may apply. You may opt out of text messages at any time by replying <strong>STOP</strong> to any message; you may reply <strong>HELP</strong> for assistance, or contact us at (561) 268-0465 or info@axiantpartners.com. Mobile carriers are not liable for delayed or undelivered messages."
  },
  {
    "type": "p",
    "html": "<strong>No Sharing or Sale of SMS Consent.</strong> Notwithstanding any other provision of this Privacy Policy, we do <strong>not</strong> share or sell the consent you provide to receive text messages, or our text-messaging opt-in records, to any third parties or affiliates for their own marketing or promotional purposes. Text-messaging originator opt-in data and consent are used solely by Axiant Partners and the service providers that help us deliver and support these messages, and are not otherwise disclosed."
  },
  {
    "type": "p",
    "html": "<strong>Telephone Numbers.</strong> Your telephone number, whether mobile or landline, is contact information that we may share, license, or sell to lenders and other third parties as described in Section 4. They may call you about financing and other products and services, as permitted by applicable law. Sharing your number does not transfer your text-message consent, and does not give anyone else permission to text you on the basis of your opt-in to Axiant Partners; only the optional Partner Contact Consent described below does that. This applies to telephone numbers you provide on or after December 22, 2026; numbers provided earlier remain subject to the Privacy Policy in effect when you provided them."
  },
  {
    "type": "p",
    "html": "<strong>Partner Contact Consent (optional).</strong> Our forms include a separate, optional Partner Contact box. If you check it, you agree that the lenders, financial service providers, lead buyers, and marketing partners with whom we share your information may call and text you at the telephone number you provided, including with automatic telephone dialing systems, automated text messages, and prerecorded or artificial voice messages, about financing and other products and services. You give this consent directly to those partners. It is separate from your consent to receive text messages from Axiant Partners, which is never shared or sold. Partner Contact consent is not a condition of any purchase or of receiving our services. Message frequency varies, and message and data rates may apply. You may revoke it at any time by replying STOP to a partner's text message, by telling a partner's caller, or by contacting us at (561) 268-0465 or info@axiantpartners.com. This applies to consent given on or after December 22, 2026."
  },
  {
    "type": "h2",
    "html": "6. Data Security"
  },
  {
    "type": "p",
    "html": "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure."
  },
  {
    "type": "h2",
    "html": "7. Your Rights"
  },
  {
    "type": "p",
    "html": "You have the right to:"
  },
  {
    "type": "ul",
    "items": [
      "Access and receive a copy of your personal information",
      "Request correction of inaccurate or incomplete information",
      "Request deletion of your personal information",
      "Object to or restrict certain processing of your information",
      "Withdraw consent where we rely on consent to process your information"
    ]
  },
  {
    "type": "h2",
    "html": "8. Cookies and Tracking Technologies"
  },
  {
    "type": "p",
    "html": "We may use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent."
  },
  {
    "type": "h2",
    "html": "9. Third-Party Links"
  },
  {
    "type": "p",
    "html": "Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit."
  },
  {
    "type": "h2",
    "html": "10. Children's Privacy"
  },
  {
    "type": "p",
    "html": "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children."
  },
  {
    "type": "h2",
    "html": "11. Changes to This Privacy Policy"
  },
  {
    "type": "p",
    "html": "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the \"Last Updated\" date."
  },
  {
    "type": "h2",
    "html": "12. Contact Us"
  },
  {
    "type": "p",
    "html": "If you have any questions about this Privacy Policy, please contact us:"
  },
  {
    "type": "ul",
    "items": [
      "Email: info@axiantpartners.com",
      "Phone: (561) 268-0465"
    ]
  }
];

export const TERMS_BLOCKS: LegalBlock[] = [
  {
    "type": "h2",
    "html": "1. Agreement to Terms"
  },
  {
    "type": "p",
    "html": "By accessing or using the The Restaurant Owners Guide website (therestaurantownersguide.com) and the services of Axiant Partners, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services."
  },
  {
    "type": "h2",
    "html": "2. Description of Service"
  },
  {
    "type": "p",
    "html": "The Restaurant Owners Guide is operated by Axiant Partners. Axiant Partners is a business loan concierge service that connects business owners with potential lending institutions. We act as an intermediary to facilitate the loan matching process. We do not directly provide loans or make lending decisions."
  },
  {
    "type": "h2",
    "html": "3. Eligibility"
  },
  {
    "type": "p",
    "html": "To use our services, you must:"
  },
  {
    "type": "ul",
    "items": [
      "Be at least 18 years of age",
      "Be a business owner or authorized representative of a business",
      "Provide accurate and complete information",
      "Have the legal capacity to enter into binding agreements"
    ]
  },
  {
    "type": "h2",
    "html": "4. User Responsibilities"
  },
  {
    "type": "p",
    "html": "You agree to:"
  },
  {
    "type": "ul",
    "items": [
      "Provide accurate, current, and complete information in your application",
      "Maintain and update your information to keep it accurate",
      "Use our services only for lawful purposes",
      "Not use our services to transmit any harmful or malicious code",
      "Not attempt to gain unauthorized access to our systems"
    ]
  },
  {
    "type": "h2",
    "html": "5. Loan Matching Process"
  },
  {
    "type": "p",
    "html": "Our service includes:"
  },
  {
    "type": "ul",
    "items": [
      "Reviewing your business loan application",
      "Matching you with up to 3 potential lending institutions based on your profile",
      "Facilitating communication between you and potential lenders",
      "Providing support throughout the application process"
    ]
  },
  {
    "type": "p",
    "html": "We do not guarantee loan approval, specific interest rates, or loan terms. All lending decisions are made solely by the financial institutions."
  },
  {
    "type": "h2",
    "html": "6. Fees and Compensation"
  },
  {
    "type": "p",
    "html": "Our concierge service is provided at no direct cost to you. Axiant Partners receives compensation from various sources, including but not limited to lending institutions for successful matches, data licensing fees, lead generation revenue, marketing partnerships, and other commercial arrangements with third parties. You acknowledge that we may generate revenue through the sharing, licensing, or sale of information you provide, and you will not be charged any fees by Axiant Partners for our matching services."
  },
  {
    "type": "h2",
    "html": "7. Information Sharing, Licensing, and Commercial Use"
  },
  {
    "type": "p",
    "html": "By submitting an application and using our services, you expressly acknowledge, agree, and consent to the following:"
  },
  {
    "type": "ul",
    "items": [
      "<strong>Broad Information Sharing:</strong> You consent to our sharing, transferring, licensing, selling, or otherwise disclosing your information to third parties, including but not limited to lending partners, financial service providers, business partners, affiliates, data brokers, marketing companies, advertising networks, service providers, and other commercial entities.",
      "<strong>Commercial Use and Monetization:</strong> You acknowledge that we may use, license, sell, or otherwise monetize your information for commercial purposes, including but not limited to revenue generation through data licensing agreements, lead generation services, marketing partnerships, and other business arrangements.",
      "<strong>Multiple Third-Party Sharing:</strong> You understand and agree that your information may be shared with multiple third parties beyond the initial lending matches, including entities that may contact you regarding various financial products, services, and commercial offers.",
      "<strong>Marketing and Communications:</strong> You consent to receiving communications, including but not limited to phone calls, emails, and postal mail, from Axiant Partners, our lending partners, business affiliates, marketing partners, and other third parties with whom we share your information. Text messages are sent by Axiant Partners only if you separately opt in to SMS, as described in the SMS/Text Messaging Terms below; your SMS opt-in consent to Axiant Partners is never shared with or sold to third parties. Our partners may call or text you using automated technology only if you check the separate optional Partner Contact box on our forms, as described under Partner Contact Consent below.",
      "<strong>Telephone Numbers:</strong> The information we may share, license, or sell includes your telephone number, whether mobile or landline. Lenders and other third parties who receive it may call you about financing and other products and services, as permitted by applicable law. This applies to telephone numbers you provide on or after December 22, 2026; numbers provided earlier remain subject to the terms in effect when you provided them.",
      "<strong>Partner Contact Consent (optional):</strong> If you check the separate optional Partner Contact box on our forms, you agree that our lending partners, lead buyers, and marketing partners may call and text you at the number you provided, including with automated technology and prerecorded or artificial voice messages, as described in our Privacy Policy. This consent is not a condition of any purchase or service, and you may revoke it at any time by replying STOP to a partner's text message or by contacting us.",
      "<strong>No Limitation on Sharing:</strong> You acknowledge that we are not limited in the number of third parties with whom we may share your information, and that such sharing may occur for purposes beyond loan matching, including marketing, advertising, analytics, research, and commercial development.",
      "<strong>Irrevocable Consent:</strong> Your consent to information sharing as described herein is irrevocable and continues to apply even after you cease using our services, subject to applicable law.",
      "<strong>Privacy Policy Incorporation:</strong> You agree that our use, sharing, licensing, and potential sale of your information as described in our <a href=\"/privacy-policy\">Privacy Policy</a> is incorporated into these Terms and Conditions by reference."
    ]
  },
  {
    "type": "p",
    "html": "You understand that by using our services, you are providing express consent to these information sharing practices, and you waive any right to claim that such sharing was unauthorized or unexpected."
  },
  {
    "type": "h2",
    "html": "8. SMS/Text Messaging Terms"
  },
  {
    "type": "p",
    "html": "By providing your mobile telephone number and opting in, you agree to receive recurring SMS/MMS text messages from Axiant Partners related to your inquiry and application, including responses to your request, application status updates, appointment coordination, and information about financing options and related services. These SMS Terms supplement and are incorporated into these Terms and Conditions."
  },
  {
    "type": "ul",
    "items": [
      "<strong>Program:</strong> Axiant Partners financing assistance and customer-care messaging.",
      "<strong>Message frequency:</strong> varies based on your interaction with us.",
      "<strong>Cost:</strong> Message and data rates may apply. Axiant Partners does not charge for the messages, but your mobile carrier's standard rates apply.",
      "<strong>Opt out:</strong> Reply STOP to any message to unsubscribe at any time. You will receive one confirmation message and no further texts unless you opt in again.",
      "<strong>Help:</strong> Reply HELP, call (561) 268-0465, or email info@axiantpartners.com.",
      "<strong>Consent not required for purchase:</strong> Your consent to receive marketing text messages is not a condition of purchasing or receiving any product or service.",
      "<strong>Carriers:</strong> Mobile carriers are not liable for delayed or undelivered messages, and supported carriers may change.",
      "<strong>Mobile information privacy:</strong> As described in our <a href=\"/privacy-policy\">Privacy Policy</a>, your SMS opt-in consent and text-messaging opt-in data are not shared with or sold to any third parties for their marketing purposes. Your telephone number itself may be shared or sold as described in Section 7; that does not give anyone else permission to text you on the basis of your opt-in to Axiant Partners. Only the optional Partner Contact Consent described in our Privacy Policy does that.",
      "<strong>Eligibility:</strong> You must be the account holder of, or authorized to opt in, the mobile number provided, and be at least 18 years of age."
    ]
  },
  {
    "type": "p",
    "html": "We may modify or terminate the text-messaging program at any time. Your continued participation after changes constitutes acceptance of the updated SMS Terms."
  },
  {
    "type": "h2",
    "html": "9. No Guarantees"
  },
  {
    "type": "p",
    "html": "While we strive to match you with appropriate lenders, we make no guarantees or warranties regarding:"
  },
  {
    "type": "ul",
    "items": [
      "Loan approval or funding",
      "Interest rates or loan terms",
      "Response times from lending institutions",
      "The suitability of any particular lender for your business"
    ]
  },
  {
    "type": "h2",
    "html": "10. Limitation of Liability"
  },
  {
    "type": "p",
    "html": "To the maximum extent permitted by law, Axiant Partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our services."
  },
  {
    "type": "h2",
    "html": "11. Intellectual Property"
  },
  {
    "type": "p",
    "html": "All content on this website, including text, graphics, logos, and software, is the property of Axiant Partners or its licensors and is protected by copyright and other intellectual property laws."
  },
  {
    "type": "h2",
    "html": "12. Termination"
  },
  {
    "type": "p",
    "html": "We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for any reason, including if you breach these Terms and Conditions."
  },
  {
    "type": "h2",
    "html": "13. Changes to Terms"
  },
  {
    "type": "p",
    "html": "We may modify these Terms and Conditions at any time. We will notify you of any material changes by posting the updated terms on this page and updating the \"Last Updated\" date. Your continued use of our services after such changes constitutes acceptance of the new terms."
  },
  {
    "type": "h2",
    "html": "14. Governing Law"
  },
  {
    "type": "p",
    "html": "These Terms and Conditions shall be governed by and construed in accordance with the laws of the State of Florida, without regard to its conflict of law provisions. You agree that any dispute arising out of or relating to these Terms or our services shall be brought exclusively in the state or federal courts located in the State of Florida, and you consent to the personal jurisdiction of those courts."
  },
  {
    "type": "h2",
    "html": "15. Contact Information"
  },
  {
    "type": "p",
    "html": "If you have any questions about these Terms and Conditions, please contact us:"
  },
  {
    "type": "ul",
    "items": [
      "Email: info@axiantpartners.com",
      "Phone: (561) 268-0465"
    ]
  }
];
