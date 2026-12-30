/**
 * Legal pages (Privacy Policy, Cookie Policy, Terms of Use), as supplied in the design.
 * All three are approved and carry the same effective date.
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
  /** Approved effective date, shown at the top of the page. */
  effectiveDate: { label: string; iso: string };
  sections: readonly LegalSection[];
}

// Approved effective date for the current versions of all legal pages.
const EFFECTIVE_DATE = { label: '1 December 2026', iso: '2026-12-01' } as const;

const p = (text: string): LegalBlock => ({ kind: 'p', text });
const h = (text: string): LegalBlock => ({ kind: 'h', text });

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  crumb: 'Privacy Policy',
  intro: 'How Arkelon Nexus Limited handles personal information.',
  metaDescription:
    'How Arkelon Nexus Limited collects, uses, shares and protects personal information under the Nigeria Data Protection Act 2023.',
  effectiveDate: EFFECTIVE_DATE,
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
  effectiveDate: EFFECTIVE_DATE,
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
  metaDescription:
    'Terms governing the use of the Arkelon Nexus Limited website, enquiries, equipment information and downloads.',
  effectiveDate: EFFECTIVE_DATE,
  sections: [
    {
      id: 'about-arkelon-and-these-terms',
      title: 'About Arkelon and these Terms',
      blocks: [
        p(
          'Arkelon Nexus Limited (RC 7062087), referred to as “Arkelon”, “we”, “us” or “our”, is a Nigerian geospatial technology and professional services company. Our activities include surveying and mapping, GIS and spatial intelligence, hydrographic surveying, engineering and construction support, precision agriculture, GNSS and positioning technologies, geospatial consultancy, equipment supply and technical support, and capacity development and training.',
        ),
        p(
          'These Terms govern access to and use of our website and its publicly available content, downloads, enquiry channels and online features. They apply to individuals, businesses, institutions and authorised representatives using the website from Nigeria or elsewhere. “You” means the person accessing the website and, where authorised, the organisation on whose behalf that person acts.',
        ),
        p(
          'Please read these Terms and our Privacy Policy before using the website. Where acceptance is required for a particular feature or transaction, we will request your affirmative agreement. If you do not agree, do not use the relevant feature. Nothing in these Terms removes rights that cannot lawfully be excluded.',
        ),
      ],
    },
    {
      id: 'website-use-and-authority',
      title: 'Website use and authority',
      blocks: [
        p(
          'You may use the website for lawful informational, professional and business purposes, including researching our services, evaluating equipment, requesting quotations and initiating legitimate procurement or partnership discussions. If acting for an organisation, you must have authority to provide its information and make any commitments on its behalf. Minors should not enter transactions without the legally required involvement of a parent or guardian.',
        ),
        p(
          'Access to public information does not appoint you as an agent, distributor, sub-dealer, representative or partner of Arkelon or any manufacturer. Such relationships require separate written authorisation.',
        ),
      ],
    },
    {
      id: 'corporate-values-and-professional-standa',
      title: 'Corporate values and professional standards',
      blocks: [
        p(
          'Our commitment to Professionalism, Reliability, Excellence, Customer Success, Innovation, Safety and Empowerment (P.R.E.C.I.S.E.) informs our operations. We aim to provide accurate information, responsible technical guidance and dependable support. These commitments do not guarantee a particular project result or commercial outcome beyond obligations agreed in a contract or imposed by law.',
        ),
      ],
    },
    {
      id: 'professional-information-and-geospatial',
      title: 'Professional information and geospatial content',
      blocks: [
        p(
          'Website articles, maps, diagrams, sample survey plans, coordinates, imagery, technical explanations and project summaries are provided for general information. They are not certified survey deliverables, legal opinions, title verification, engineering approvals, navigational charts or site-specific professional advice. Do not rely on them to establish land ownership or boundaries, execute construction, navigate vessels, operate machinery or make safety-critical decisions without appropriate independent verification and qualified professional advice.',
        ),
        p(
          'Survey and mapping outputs are subject to their stated coordinate reference system, datum, survey date, accuracy, methodology and limitations. Use project-specific deliverables only for their agreed purpose and in accordance with the relevant contract and applicable professional standards. Regulated surveying and other professional work will be undertaken subject to applicable qualifications, authorisations and local requirements.',
        ),
        p(
          'Illustrative, stock or computer-generated imagery may be used to explain capabilities. Such imagery is not evidence of a particular completed project or actual staff unless expressly identified as such. Project descriptions distinguish company assignments from personnel’s previous experience where applicable.',
        ),
      ],
    },
    {
      id: 'enquiries-proposals-and-contract-formati',
      title: 'Enquiries, proposals and contract formation',
      blocks: [
        p(
          'Submitting an enquiry, requesting a quotation, downloading a brochure, or receiving an automated acknowledgement does not, by itself, create a binding order, professional engagement, tender award, or obligation to supply. A contract arises when the parties reach agreement through an accepted quotation, a purchase order accepted by Arkelon, a signed agreement, or other legally effective confirmation.',
        ),
        p(
          'Project scope, deliverables, professional fees, timelines, client responsibilities, access permissions, safety requirements, acceptance criteria, intellectual property and payment milestones are determined by the relevant engagement documents. Tender participation and institutional procurement remain subject to applicable procurement rules and agreed bid conditions.',
        ),
        p(
          'Where a separate contract applies, its terms govern the transaction to the extent of any inconsistency with these website Terms, subject always to mandatory law. These Terms do not amend existing contracts or grant authority to commit either party without proper approval.',
        ),
      ],
    },
    {
      id: 'equipment-specifications-and-commercial',
      title: 'Equipment, specifications and commercial information',
      blocks: [
        p(
          'Product descriptions, brochures, images and specifications are intended to assist selection. Manufacturer specifications, configurations, software licences, compatibility and availability may change. Published accuracy, battery endurance, communication range and productivity figures may depend on test conditions, configuration, environment and operating practice. Confirm the exact model, accessories, licences, compatibility and performance requirements with us before purchase.',
        ),
        p(
          'Prices, where displayed, are indicative unless expressly stated as a binding offer. Confirmed quotations will identify the applicable price, currency, validity period, taxes, delivery and other charges as appropriate. Foreign exchange, freight, customs and stock changes may affect unaccepted quotations; accepted orders are governed by their agreed price and adjustment provisions. We will disclose material charges before a customer commits.',
        ),
        p(
          'Delivery, import arrangements, payment, title, risk, installation, training, warranty, repairs, cancellations and returns are governed by the relevant transaction agreement and applicable law. Manufacturer warranty conditions do not displace statutory consumer remedies. Temporary or permanent software activation and instalment arrangements must be expressly agreed in the relevant sale contract.',
        ),
        p(
          'SingularXYZ and other manufacturers retain their respective trademarks and product rights. References to manufacturer relationships do not imply that a manufacturer is a party to a customer contract with Arkelon, or that Arkelon can alter the manufacturer’s obligations without authority.',
        ),
      ],
    },
    {
      id: 'payments-fraud-prevention-and-official-c',
      title: 'Payments, fraud prevention and official communications',
      blocks: [
        p(
          'Make payments only against verified Arkelon invoices and confirmed payment instructions. Independently verify any unexpected change to bank details using an established contact channel before transferring funds. Do not disclose passwords, PINs or one-time codes through website forms or messaging channels. Notify us promptly of suspected impersonation or fraudulent communications.',
        ),
        p(
          'Payment obligations, refunds, credit arrangements and remedies are determined by the relevant contract and applicable law. Nothing here excludes responsibility for fraud, misrepresentation or other liability that cannot lawfully be excluded.',
        ),
      ],
    },
    {
      id: 'intellectual-property-and-permitted-down',
      title: 'Intellectual property and permitted downloads',
      blocks: [
        p(
          'The website design, original text, graphics, logos, photographs, articles, and other materials are owned by Arkelon or used with appropriate permission, subject to third-party rights. Manufacturer brochures, software and trademarks remain subject to their respective ownership and licence terms. Copyright and other intellectual property rights are protected under applicable law.',
        ),
        p(
          'You may browse, print or download publicly offered materials for personal use, internal business evaluation or legitimate procurement review, retaining attribution and notices. You may share links to public pages. You may not reproduce or republish substantial protected content, remove attribution, use logos to imply endorsement, resell content or commercially exploit protected material without permission, except as permitted by law. This does not restrict lawful quotation, fair dealing or other statutory exceptions.',
        ),
        p(
          'Project deliverables, survey data, CAD drawings, GIS databases, software and licensed documentation supplied under an engagement are governed by the applicable contract and licence. Website access alone transfers no ownership or rights to those materials.',
        ),
      ],
    },
    {
      id: 'acceptable-use-and-website-security',
      title: 'Acceptable use and website security',
      blocks: [
        p(
          'Do not use the website to commit fraud, impersonate persons, submit misleading procurement information, infringe rights, distribute malware, access restricted systems without authorisation, interfere with services or collect personal or confidential information unlawfully. Do not circumvent access controls or conduct unauthorised security testing. Automated collection must not breach applicable law or access restrictions, or materially disrupt the website.',
        ),
        p(
          'We may take proportionate steps to protect the website, including restricting abusive access and investigating suspected misuse. Please report security concerns responsibly through our contact channels and avoid accessing or disclosing information beyond what is necessary to report the issue.',
        ),
      ],
    },
    {
      id: 'submissions-and-confidential-project-inf',
      title: 'Submissions and confidential project information',
      blocks: [
        p(
          'You must have lawful authority to submit information, documents or imagery to us. Information submitted for an enquiry may be used to assess and respond to that enquiry, subject to our Privacy Policy and applicable confidentiality duties. Submitting information does not transfer ownership of your intellectual property to us.',
        ),
        p(
          'Do not upload sensitive survey coordinates, classified infrastructure records, identity documents, confidential tender files or third-party proprietary material through ordinary public forms unless specifically requested through an appropriate secure channel. For sensitive assignments, we may agree confidentiality, data transfer and security arrangements before detailed exchange. We will respect applicable contractual and legal confidentiality obligations. No public submission facility should be treated as a substitute for a project-specific secure exchange arrangement.',
        ),
      ],
    },
    {
      id: 'privacy-cookies-and-external-services',
      title: 'Privacy, cookies and external services',
      blocks: [
        p(
          'Our Privacy Policy explains how we collect, use, share, retain, and protect personal data, including in relation to international manufacturer support. It is available through the website footer. Where deployed, optional cookies and similar technologies are managed in accordance with applicable consent requirements. Accepting these Terms does not constitute consent to optional tracking or direct marketing.',
        ),
        p(
          'Links to manufacturer websites, external mapping services, social platforms, messaging applications and other resources may be provided for convenience. External services operate under their own terms and privacy notices. We do not control their content or availability, but remain responsible for our own conduct and applicable legal obligations.',
        ),
      ],
    },
    {
      id: 'international-access-and-regulatory-comp',
      title: 'International access and regulatory compliance',
      blocks: [
        p(
          'Our website is operated by a Nigerian company and may be accessed internationally. Availability of professional services, equipment, software and technical support in a particular country depends on applicable local law, licensing, import and export controls, manufacturer authorisations and agreed commercial arrangements. Users must comply with laws applicable to their own activities.',
        ),
        p(
          'Cross-border engagements may require permits, customs documentation, tax arrangements, end-use checks, applicable sanctions screening and local professional authorisation. The relevant contract will identify the parties’ responsibilities. We do not represent that every product or service is authorised in every jurisdiction. Mandatory consumer and other legal protections in the relevant jurisdiction remain unaffected.',
        ),
      ],
    },
    {
      id: 'availability-accuracy-and-corrections',
      title: 'Availability, accuracy and corrections',
      blocks: [
        p(
          'We aim to maintain a useful, accurate and accessible website, but information may become outdated or contain inadvertent errors. We may correct content, update product listings, suspend features or undertake maintenance. We do not promise uninterrupted availability or that every public resource is suitable for every purpose. Material errors affecting an accepted transaction will be handled under the applicable contract and law.',
        ),
        p(
          'If you identify a material error or accessibility issue, please notify us. We welcome reasonable requests for alternative formats or clarification.',
        ),
      ],
    },
    {
      id: 'responsibility-and-limitations-of-liabil',
      title: 'Responsibility and limitations of liability',
      blocks: [
        p(
          'To the extent permitted by applicable law, we are not responsible for loss arising solely from unauthorised use of website materials, reliance on general information in place of necessary professional verification, or independent third-party services outside our reasonable control. For business users, indirect or consequential losses arising solely from ordinary use of the public website are excluded to the extent lawful.',
        ),
        p(
          'Nothing in these Terms excludes or limits liability for fraud, fraudulent misrepresentation, wilful misconduct, death or personal injury where exclusion is prohibited, statutory product or service obligations, or any other liability or remedy that cannot lawfully be excluded. Nothing limits liability arising under a separate professional engagement or sale contract except as lawfully agreed in that contract. These limitations are not intended to impose unfair or unreasonable terms on consumers.',
        ),
      ],
    },
    {
      id: 'consumer-rights-complaints-and-dispute-r',
      title: 'Consumer rights, complaints and dispute resolution',
      blocks: [
        p(
          'We respect applicable consumer rights, including rights relating to fair dealing, accurate information, quality, safety and remedies. If a concern arises, please get in touch with us with the relevant details so we can investigate and seek a reasonable resolution. You may also approach the Federal Competition and Consumer Protection Commission (FCCPC), the Nigeria Data Protection Commission (NDPC) or another competent authority as appropriate.',
        ),
        p(
          'These Terms are governed by the laws of the Federal Republic of Nigeria, without depriving users of mandatory protections applicable in their jurisdiction. Parties are encouraged to resolve disputes amicably through negotiation or mutually agreed mediation. If unresolved, disputes may be brought before a competent court, subject to applicable jurisdiction rules. Arbitration applies only where separately and validly agreed, under the Arbitration and Mediation Act 2023 where applicable. Nothing restricts access to lawful regulatory complaints, urgent relief or mandatory consumer remedies.',
        ),
      ],
    },
    {
      id: 'changes-severability-and-notices',
      title: 'Changes, severability and notices',
      blocks: [
        p(
          'We may revise these Terms to reflect changes in law, technology or business activities. The current version and effective date will be displayed on the website. We will communicate material changes where required, and they will operate prospectively; they do not retrospectively alter accepted contracts without lawful agreement. Where affirmative acceptance is necessary, we will request it.',
        ),
        p(
          'If a provision is held invalid or unenforceable, the remaining provisions continue to apply to the extent lawful. Failure to enforce a provision on one occasion does not waive the right to enforce it subsequently. These Terms do not override statutory obligations or the terms of a separately agreed contract.',
        ),
      ],
    },
    {
      id: 'contact-information',
      title: 'Contact information',
      blocks: [
        p('Arkelon Nexus Limited (RC 7062087)'),
        p('**Email:** info@arkelonnexus.com; arkelon.nexusltd@gmail.com'),
        p('**Website:** www.arkelonnexus.com'),
        p(
          'For website enquiries, intellectual property notices, complaints or suspected fraud, please identify the subject of your message. For privacy-related requests, refer to our Privacy Policy.',
        ),
      ],
    },
    {
      id: 'legal-and-regulatory-framework',
      title: 'Legal and regulatory framework',
      blocks: [
        p(
          'These Terms are informed by the following Nigerian legislation and regulatory frameworks, as applicable and as amended: Federal Competition and Consumer Protection Act 2018; Copyright Act 2022; Cybercrimes (Prohibition, Prevention, etc.) Act 2015, as amended in 2024; Nigeria Data Protection Act 2023 and its General Application and Implementation Directive 2025; Evidence Act 2011, as amended in 2023; Arbitration and Mediation Act 2023; and applicable surveying legislation and professional regulations. International mandatory laws apply where their scope is met.',
        ),
        p(
          'Official regulatory resources: FCCPC — https://fccpc.gov.ng/; NDPC — https://ndpc.gov.ng/; Nigerian Copyright Commission — https://copyright.gov.ng/; Surveyors Council of Nigeria — https://surcon.gov.ng/.',
        ),
      ],
    },
  ],
};
