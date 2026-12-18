/**
 * Legal pages (Privacy Policy, Cookie Policy, Terms of Use), as supplied in the design.
 * Both policies are marked "Draft for review" until the company confirms them.
 *
 * Inline formatting in paragraph text: **bold**. Email addresses and http(s) URLs
 * become links automatically (see LegalRichText).
 */

export type LegalBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'list'; items: readonly string[] };

export interface LegalSection {
  id: string;
  title: string;
  /** Shorter label for the "On this page" list, when the title is long. */
  navLabel?: string;
  blocks: readonly LegalBlock[];
}

export interface LegalDocument {
  title: string;
  /** Uppercase breadcrumb label. */
  crumb: string;
  intro?: string;
  metaDescription: string;
  /** Shows the "Draft for review" notice. */
  draft: boolean;
  sections: readonly LegalSection[];
}

const p = (text: string): LegalBlock => ({ kind: 'p', text });
const h = (text: string): LegalBlock => ({ kind: 'h', text });

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  crumb: 'Privacy Policy',
  intro: 'How Arkelon Nexus Limited handles personal information.',
  metaDescription:
    'How Arkelon Nexus Limited collects, uses, shares and protects personal information under the Nigeria Data Protection Act 2023.',
  draft: true,
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      blocks: [
        p(
          'Arkelon Nexus Limited (RC 7062087), referred to as “Arkelon”, “we”, “us” or “our”, is a Nigerian geospatial technology and professional services company. We provide surveying, mapping, hydrographic, and engineering services; spatial intelligence; precision agriculture solutions; positioning technologies; equipment supply; technical support; training; and consultancy.',
        ),
        p(
          'Business address: 3, Olorunisola Street, Alade Bus Stop, Allen, Ikeja, Lagos State, Nigeria. Website: www.arkelonnexus.com. Privacy enquiries: arkelon.nexusltd@gmail.com (subject: Privacy Request).',
        ),
        p(
          'We act as a data controller when we determine why and how personal data is processed for our business. Where we process personal data solely on a client’s instructions, we act as a data processor and follow the applicable project contract and lawful instructions.',
        ),
      ],
    },
    {
      id: 'scope',
      title: 'Scope and commitment',
      blocks: [
        p(
          'This policy explains how we handle personal data relating to website visitors, prospective and existing clients, customer representatives, suppliers, dealers, business partners, training participants and individuals whose information is encountered during our professional assignments. Separate notices may apply to recruitment, employment or specific projects.',
        ),
        p(
          'We process personal data in accordance with applicable law, including the Nigeria Data Protection Act 2023 (NDPA), particularly sections 24–28, 34–43 and 46, and the General Application and Implementation Directive 2025 (GAID). We respect the privacy protections under section 37 of the Constitution of the Federal Republic of Nigeria. The EU General Data Protection Regulation (GDPR), UK GDPR and other national privacy laws apply where their territorial and material scope is met. This notice does not replace project-specific confidentiality or data processing agreements, and does not limit mandatory statutory rights.',
        ),
      ],
    },
    {
      id: 'information-we-collect',
      title: 'Information we may collect',
      blocks: [
        p(
          'Contact and business details: names, telephone numbers, email addresses, organisations, roles and business addresses. Enquiries and transactions: service requirements, correspondence, quotations, contracts, invoices, delivery addresses, payment references and equipment support records.',
        ),
        p(
          'Project information: survey plans, land and asset records, coordinates, imagery, site observations, photographs and technical files, where these identify or relate to individuals. Training and events: registration details, attendance and feedback. Identification and due diligence information may be requested when necessary for lawful contractual, tender or regulatory requirements. Equipment and software records may include serial numbers, device identifiers, activation details, diagnostic logs and location information supplied during technical support. For corporate onboarding, we may receive authorised representative details and professional credentials.',
        ),
      ],
    },
    {
      id: 'sources',
      title: 'Sources and website information',
      blocks: [
        p(
          'We may receive information directly from you, your employer or authorised representative, project clients, public registers where lawful, referrals, manufacturers and service partners. When you visit our website, hosting systems may collect IP addresses, browser and device information, requested pages, timestamps and security logs. Optional analytics or marketing technologies, if deployed, are subject to the cookie provisions below.',
        ),
        p(
          'We do not require sensitive personal data for ordinary website enquiries. Where sensitive information is necessary for a particular assignment, we will establish an applicable legal condition, provide additional information where required and apply proportionate safeguards. Please do not send unnecessary identity documents, confidential plans or financial credentials through ordinary enquiry forms.',
        ),
      ],
    },
    {
      id: 'lawful-bases',
      title: 'Why we process information and our lawful bases',
      navLabel: 'Why we process information and our lawful bases',
      blocks: [
        h('Enquiries, quotes, sales and service delivery'),
        p(
          'To respond, prepare proposals, process orders, deliver equipment and services, administer licences and support customers. We rely on contractual necessity or requested pre-contractual steps where applicable, and legitimate interests in managing business relationships with corporate representatives.',
        ),
        h('Project execution and technical support'),
        p(
          'To plan surveys, manage project teams, process deliverables, resolve faults and coordinate warranties. We rely on the applicable contract, lawful client instructions or legitimate interests, as appropriate.',
        ),
        h('Compliance and administration'),
        p(
          'To maintain tax, accounting and contractual records, meet lawful regulatory obligations, prevent fraud and establish or defend legal claims. We rely on legal obligations or legitimate interests, as applicable.',
        ),
        h('Website operation and security'),
        p(
          'To operate and protect our website and communications, troubleshoot errors and prevent misuse. We rely on legitimate interests, subject to applicable cookie and consent requirements.',
        ),
        h('Marketing, newsletters and event communications'),
        p(
          'To send promotional messages or subscribe individuals to updates, we obtain consent where required, including for direct marketing under applicable Nigerian directives. You may unsubscribe at any time. Service communications are not conditional on marketing consent.',
        ),
        p(
          'Where we rely on legitimate interests, we consider the necessity of processing and the impact on individual rights. Providing information necessary for a contract or a legal requirement may be mandatory; without it we may be unable to provide the requested service. Optional information is voluntary.',
        ),
      ],
    },
    {
      id: 'client-confidentiality',
      title: 'Surveying, mapping and client confidentiality',
      blocks: [
        p(
          'Geospatial data may be personal data when it identifies a person directly or can reasonably be linked to one, for example through property ownership, precise locations or identifiable imagery. We limit collection and use to the authorised purpose and apply appropriate restrictions to access, sharing and publication.',
        ),
        p(
          'We handle client survey plans, control coordinates, infrastructure information, tender documents, and commercially sensitive files under applicable contractual confidentiality and security obligations, whether or not they contain personal data. We do not publish identifiable client records, project imagery or sensitive site information for promotional purposes without appropriate authority and a lawful basis. Where we act as processor, requests about project data may be referred to the responsible client. For assignments involving UAV imagery, hydrographic data, GIS databases, precision agriculture, energy assets or critical infrastructure, access and onward disclosure are restricted according to the project requirements and applicable law. Where acting as processor, we use the data only on documented lawful client instructions, assist the client with applicable rights and security obligations, and return or delete data at the end of the engagement as agreed, subject to lawful retention. We will not use confidential project data to train AI systems or for unrelated purposes without appropriate authority and a lawful basis.',
        ),
      ],
    },
    {
      id: 'sharing',
      title: 'Sharing and disclosure',
      blocks: [
        p(
          'We may disclose only information reasonably necessary for an authorised purpose to relevant recipients, including: hosting, email, cloud and IT service providers; professional advisers and project subcontractors; banks, payment and logistics providers; equipment manufacturers (including SingularXYZ), authorised support or repair partners; and competent authorities where legally required. Manufacturers may receive equipment serial numbers, licence or fault information, and the customer contact details needed for activation and warranty support.',
        ),
        p(
          'We require processors to handle information under appropriate contractual safeguards. Some recipients, including banks or manufacturers acting for their own purposes, may be independent controllers and issue their own privacy notices. We do not sell personal data. We do not publish confidential customer records as marketing material without appropriate authorisation.',
        ),
      ],
    },
    {
      id: 'international-transfers',
      title: 'International data transfers',
      blocks: [
        p(
          'Our business is based in Nigeria. Equipment manufacturer support may involve China; other overseas destinations depend on the relevant hosting, communications and technical service arrangements. Before transferring personal data abroad, we assess the transfer and rely on an applicable mechanism under sections 41–43 of the NDPA, such as adequate protection supported by applicable legal or contractual safeguards, or a legally permitted exception. Where the EU GDPR or UK GDPR applies, we use the relevant adequacy mechanism, approved contractual safeguards or applicable statutory derogation. Contact us for details of the destinations and safeguards relevant to your information, including a copy or description of applicable safeguards, subject to lawful confidentiality restrictions.',
        ),
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and similar technologies',
      blocks: [
        p(
          'Cookies and similar technologies may be used to enable website functionality, security and accessibility. We will enable non-essential technologies, such as analytics, advertising, or tracking integrations, only after valid consent where required. Visitors may accept or reject optional categories and change their choices through Cookie Settings when such technologies are used. Our cookie notice will identify the technologies actually deployed, their providers, purposes and durations. Essential technologies are limited to what is necessary for operation and security, subject to applicable law. Essential cookies do not require consent where legally exempt. We do not treat continued browsing as consent to optional tracking. Cookie preferences may be withdrawn as easily as they are granted. Browser settings may also help control cookies.',
        ),
      ],
    },
    {
      id: 'retention',
      title: 'Data retention',
      blocks: [
        p(
          'We retain personal data only as long as necessary for the purpose for which it was collected, legal obligations, warranty administration, applicable professional record-keeping duties, and legitimate claims. Retention is determined by the nature of the record, contract, applicable statutory period and any dispute or legal hold.',
        ),
        p(
          'Pre-contract due diligence information for transactions that do not proceed is deleted within six months where the GAID requires it, unless a justified legal-claim archival basis applies. Project and transaction records are retained for the relevant contractual, statutory and professional periods; marketing records are retained until consent is withdrawn or the purpose expires, with minimal suppression records kept to honour opt-outs. When retention is no longer justified, we securely delete or anonymise records.',
        ),
      ],
    },
    {
      id: 'security',
      title: 'Security and incidents',
      blocks: [
        p(
          'We take reasonable organisational and technical measures proportionate to the risks of processing, including access restrictions, secure transmission and storage arrangements, staff confidentiality, and appropriate service-provider oversight. No system is completely immune to security risks. In the event of a personal data breach, we will assess and contain the incident and notify the Nigeria Data Protection Commission and affected individuals within applicable statutory timeframes where notification is required. Where the NDPA requires notification to the Commission, we will notify it within 72 hours of becoming aware of a breach likely to pose a risk to individuals’ rights and freedoms. Where a breach is likely to result in a high risk, we will inform affected individuals without undue delay, as required by law. When acting as processor, we notify the relevant controller promptly in accordance with applicable law and the project agreement.',
        ),
      ],
    },
    {
      id: 'your-rights',
      title: 'Your privacy rights',
      blocks: [
        p(
          'Subject to applicable law and permitted exceptions, you may request access to your personal data and information about its processing; correction of inaccurate information; deletion; restriction of processing; portability; objection to processing, including direct marketing; and withdrawal of consent. You may also exercise applicable rights concerning decisions based solely on automated processing that significantly affect you. Withdrawal does not invalidate earlier lawful processing.',
        ),
        p(
          'To exercise a right, email the privacy contact in section 1. We may request proportionate identity or authority verification. We will respond within the applicable legal timeframe and explain any lawful limitation or refusal. You may complain directly to the Nigeria Data Protection Commission (https://ndpc.gov.ng/), or another competent supervisory authority where applicable, without first exhausting our internal process. Requests are ordinarily handled without charge, subject to lawful exceptions. Where GDPR applies, the usual response period is one month, subject to lawful extensions and notification. You may also request information about the sources of your data and the recipients of that data.',
        ),
      ],
    },
    {
      id: 'children-automated-decisions',
      title: 'Children and automated decisions',
      blocks: [
        p(
          'Our commercial website and services are intended for professional and business audiences and are not directed at children. If a project or training activity requires processing a child’s personal data, we will apply the necessary lawful basis and age-appropriate safeguards, including parental or guardian authorisation where required. We do not intend to use website enquiries to make solely automated decisions producing legal or similarly significant effects on individuals; any such future activity will be assessed and disclosed before implementation.',
        ),
      ],
    },
    {
      id: 'third-party-websites',
      title: 'Third-party websites and communications',
      blocks: [
        p(
          'Our website may link to manufacturer websites, social networks, WhatsApp or other external services. Their own privacy notices govern information they collect independently. When you contact us through those services, we handle the information we receive under this policy. We recommend reviewing the third party’s privacy notice before sharing personal information.',
        ),
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: [
        p(
          'We may revise this policy as our services, technologies or legal obligations change. The current version and effective date will be displayed on our website. We will provide additional notice and obtain fresh consent where a material change requires it.',
        ),
      ],
    },
    {
      id: 'contact',
      title: 'Contact and complaints',
      blocks: [
        p(
          'For questions, requests, or concerns about personal data, don’t hesitate to contact Arkelon Nexus Limited. Email: info@arkelonnexus.com | arkelon.nexusltd@gmail.com. Website: www.arkelonnexus.com.',
        ),
        p(
          'Nigeria Data Protection Commission (NDPC): https://ndpc.gov.ng/ — consult the Commission’s official website for complaint submission channels. Where other privacy laws apply, you may also contact the competent supervisory authority in the relevant jurisdiction.',
        ),
        h('Our commitment'),
        p(
          'We recognise that trust is fundamental to professional surveying, technology supply and consultancy. We aim to treat personal information and client records with care, respect and accountability throughout our business relationships.',
        ),
        h('Legal and regulatory references'),
        {
          kind: 'list',
          items: [
            'Nigeria Data Protection Act 2023 — https://ndpc.gov.ng/',
            'Nigeria Data Protection Act General Application and Implementation Directive 2025 — https://ndpc.gov.ng/',
            'EU General Data Protection Regulation (EU) 2016/679 — https://eur-lex.europa.eu/eli/reg/2016/679/oj',
            'UK data protection guidance — https://ico.org.uk/',
          ],
        },
      ],
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  title: 'Cookie Policy',
  crumb: 'Cookie Policy',
  metaDescription:
    'How cookies and similar technologies may be used on the Arkelon Nexus Limited website, and the choices available to visitors.',
  draft: true,
  sections: [
    {
      id: 'introduction',
      title: 'Introduction',
      blocks: [
        p(
          'Arkelon Nexus Limited is committed to protecting the privacy of individuals, clients, customers, business partners and organisations that interact with our digital platforms.',
        ),
        p(
          'This Cookie Policy explains how cookies and similar technologies may be used on our website, their purposes and the choices available to visitors.',
        ),
      ],
    },
    {
      id: 'what-are-cookies',
      title: 'What Are Cookies?',
      blocks: [
        p(
          'Cookies are small data files that may be stored on your computer, smartphone, tablet or other device when you visit a website. They enable websites to recognise devices, remember preferences, maintain security and improve functionality.',
        ),
        p(
          'Similar technologies may include tracking pixels, browser storage, tags and other digital identifiers.',
        ),
      ],
    },
    {
      id: 'why-we-use-cookies',
      title: 'Why We Use Cookies',
      blocks: [
        p('Where applicable, we use cookies and similar technologies to:'),
        {
          kind: 'list',
          items: [
            'Maintain website security and essential functionality.',
            'Improve website performance, accessibility and navigation.',
            'Remember visitor preferences and consent choices.',
            'Understand engagement with our professional services, equipment, publications and other website content.',
            'Improve our digital communications and customer experience.',
            'Measure the effectiveness of approved marketing activities.',
          ],
        },
      ],
    },
    {
      id: 'categories',
      title: 'Categories of Cookies',
      blocks: [
        p(
          'Our website may use strictly necessary, functional, analytics and performance, and marketing cookies. Strictly necessary cookies support essential website operations. Optional cookies are activated only in accordance with applicable consent requirements and your selected preferences.',
        ),
      ],
    },
    {
      id: 'third-party-cookies',
      title: 'Third-Party Cookies',
      blocks: [
        p(
          'Where applicable, third-party service providers may use cookies for website analytics, embedded maps, videos, social media integrations, communication tools, and digital marketing services.',
        ),
        p(
          'Such providers may process information outside Nigeria. Where applicable, international transfers shall be handled in accordance with relevant data protection requirements and the safeguards described in our Privacy Policy.',
        ),
        p(
          'Details of active cookies, their providers, purposes, and storage periods are available through our cookie information or preference centre.',
        ),
      ],
    },
    {
      id: 'managing-consent',
      title: 'Managing Your Consent',
      blocks: [
        p(
          'You may accept all cookies, reject optional cookies or customise your preferences through our Cookie Preference Centre.',
        ),
        p(
          'You may change or withdraw your consent at any time by selecting **Cookie Settings** in the website footer.',
        ),
        p(
          'Rejecting optional cookies will not prevent access to our essential website services, although certain optional features may be unavailable.',
        ),
        p('You may also manage or delete cookies through your web browser settings.'),
      ],
    },
    {
      id: 'duration',
      title: 'Cookie Duration',
      blocks: [
        p(
          'Some cookies expire when your browsing session ends, while others remain on your device for a specified period or until you delete them.',
        ),
        p(
          'Cookie retention periods shall be determined according to their purposes, applicable legal requirements and the principle of data minimisation.',
        ),
      ],
    },
    {
      id: 'legal-framework',
      title: 'Legal and Regulatory Framework',
      blocks: [
        p(
          'This policy is guided by the Nigeria Data Protection Act 2023, the Nigeria Data Protection Act General Application and Implementation Directive 2025, and other applicable national and international data protection requirements, including the European Union General Data Protection Regulation and relevant electronic privacy legislation where legally applicable.',
        ),
      ],
    },
    {
      id: 'changes',
      title: 'Changes to This Policy',
      blocks: [
        p(
          'Arkelon Nexus Limited may update this Cookie Policy to reflect changes in technology, website functionality, operational requirements or applicable legislation.',
        ),
        p(
          'Material changes affecting consent choices will be communicated appropriately, and renewed consent will be requested where required.',
        ),
      ],
    },
    {
      id: 'contact',
      title: 'Contact Information',
      blocks: [
        p(
          'For enquiries concerning this Cookie Policy, privacy preferences or the processing of personal information, please contact:',
        ),
        p('**Arkelon Nexus Limited**'),
        p('**Website:** www.arkelonnexus.com'),
        p('**Email:** info@arkelonnexus.com; arkelon.nexusltd@gmail.com'),
        p(
          'For further information concerning personal data processing and your rights, please refer to our Privacy Policy.',
        ),
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: 'Terms of Use',
  crumb: 'Terms of Use',
  metaDescription: 'Terms governing the use of the Arkelon Nexus Limited website.',
  draft: true,
  sections: [
    {
      id: 'placeholder',
      title: 'Terms of Use',
      blocks: [
        p(
          'Our Terms of Use are being prepared and will be published here. For questions about using this website in the meantime, please contact info@arkelonnexus.com.',
        ),
      ],
    },
  ],
};
