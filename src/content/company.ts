import type { CoreValue, TeamMember } from '@/types/content';

/** Home page intro heading and copy. */
export const homeIntroTitle = 'Transforming Geospatial Intelligence into Real-World Impact';

export const homeIntroParagraphs: readonly string[] = [
  'Arkelon Nexus Limited is a technology-driven Nigerian surveying, engineering support and geospatial solutions company committed to helping businesses, governments and institutions make informed decisions through accurate data, innovative technologies and professional expertise.',
  'From land and hydrographic surveying to spatial intelligence, precision agriculture, equipment solutions and capacity development, we bridge the gap between technology and practical application.',
  'Our commitment goes beyond delivering services — we create measurable value, empower professionals and support sustainable development.',
];

/** About page "Who We Are" copy (About Us developer brief, December 2026). */
export const aboutIntroParagraphs: readonly string[] = [
  'Arkelon Nexus Limited is a Nigerian geospatial technology and solutions company committed to transforming accurate spatial information into meaningful decisions, efficient operations and sustainable development.',
  'We integrate professional surveying and mapping, geospatial intelligence, engineering support, precision agriculture, advanced positioning technologies, equipment distribution, consultancy and capacity development to meet the evolving needs of diverse industries.',
  'Built on our leadership’s professional experience and technical network, we combine local knowledge with international industry insight to help businesses, institutions, and professionals address complex challenges and create lasting value.',
  'Based in Lagos, Nigeria, we are building a platform for dependable geospatial services and technology solutions across Nigeria and beyond.',
];

/** Managing Director's message: pull quote plus the full message as live text. */
export const mdMessage = {
  quote:
    'Precision is not simply how we measure. It is how we create value, earn trust and move industries forward.',
  name: 'Surv. Noah Obafemi',
  role: 'Managing Director & Principal Surveyor',
  paragraphs: [
    'At Arkelon Nexus, we believe that precision is not simply how we measure. It is how we create value, earn trust and move industries forward.',
    'We are building a company that brings professional expertise, advanced geospatial technology and practical support together. Our purpose is to help clients make better decisions, execute projects with confidence and unlock new possibilities through reliable spatial intelligence.',
    'As we grow, our focus remains clear: to serve with professionalism, invest in people, embrace innovation and build partnerships that create meaningful impact. We welcome the opportunity to work with you and contribute to the future of the geospatial industry in Nigeria and beyond.',
  ],
} as const;

/** "Our Value Proposition" pillars. */
export const valueProposition = {
  title: 'Connecting Precision, Technology and Expertise to Create Lasting Value.',
  text: 'We combine professional expertise, advanced geospatial technologies and client-focused solutions to deliver reliable intelligence, support efficient operations and enable sustainable development across industries.',
  pillars: [
    { title: 'Precision', text: 'Reliable spatial data and disciplined professional execution.' },
    { title: 'Technology', text: 'Modern equipment, practical training and smarter workflows.' },
    {
      title: 'Impact',
      text: 'Solutions designed to support better decisions and lasting client value.',
    },
  ],
} as const;

/** "Why Choose Arkelon Nexus?" differentiators. */
export const whyChooseUs = [
  {
    title: 'Professional Expertise',
    text: 'Registered surveying expertise supported by a multidisciplinary professional network.',
  },
  {
    title: 'Technology-Driven Approach',
    text: 'Fit-for-purpose geospatial technologies and modern field-to-office workflows.',
  },
  {
    title: 'Integrated Solutions',
    text: 'Professional services, technical advice, equipment supply and capacity development in one coordinated approach.',
  },
  {
    title: 'Local Insight, Global Perspective',
    text: 'International industry experience and Nigeria-focused professional understanding.',
  },
  {
    title: 'Client-Focused Support',
    text: 'Practical training, technical guidance and a commitment to responsive after-sales support.',
  },
  {
    title: 'Quality and Responsible Delivery',
    text: 'Disciplined project planning, quality control and risk-aware execution aligned with agreed requirements.',
  },
] as const;

/** SingularXYZ partnership block on the About page. */
export const partnershipParagraphs: readonly string[] = [
  'As the Exclusive Authorised Distributor of SingularXYZ products in Nigeria, Arkelon Nexus Limited connects advanced geospatial and precision agriculture technologies with local professional expertise, technical guidance and practical support.',
  'Our partnership is focused on expanding access to dependable and affordable technology, supporting users and advancing geospatial innovation across Nigeria.',
];

export const teamIntro =
  'Bringing together diverse professional expertise, technical competence and a shared commitment to excellence, our team works collaboratively to support dependable geospatial solutions and exceptional client value.';

export const mission =
  'To deliver innovative geospatial solutions, professional expertise, advanced technologies, and capacity-building services that enable clients to make informed decisions, execute projects efficiently, and achieve lasting value.';

export const vision =
  'To be Africa’s most trusted geospatial technology and solutions company, empowering sustainable development through precision, innovation, and transformative intelligence.';

/** P.R.E.C.I.S.E. — the acronym is derived from these letters, so order matters. */
export const coreValues: readonly CoreValue[] = [
  {
    letter: 'P',
    title: 'Professionalism',
    description:
      'We uphold the highest standards of technical competence, ethics, and accountability in every project, ensuring our clients receive services they can trust.',
  },
  {
    letter: 'R',
    title: 'Reliability',
    description:
      'We are committed to delivering dependable solutions, accurate results, and responsive support that our clients can consistently rely upon.',
  },
  {
    letter: 'E',
    title: 'Excellence',
    description:
      'We pursue excellence in everything we do, striving to exceed expectations through quality service, precision execution, and continuous improvement.',
  },
  {
    letter: 'C',
    title: 'Customer Success',
    description:
      'Our success is measured by our clients’ success. We focus on delivering solutions that create measurable value and long-term impact.',
  },
  {
    letter: 'I',
    title: 'Innovation',
    description:
      'We embrace emerging technologies, creative thinking, and continuous improvement to deliver smarter, more effective solutions.',
  },
  {
    letter: 'S',
    title: 'Safety',
    description:
      'We believe that no project is successful without safety. We always promote responsible operations, risk awareness, and safe working practices.',
  },
  {
    letter: 'E',
    title: 'Empowerment',
    description:
      'We invest in people, partnerships, knowledge transfer, and capacity development to support sustainable growth and industry advancement.',
  },
];

export const coreValuesAcronym = coreValues.map((value) => `${value.letter}.`).join('');

export const team: readonly TeamMember[] = [
  {
    slug: 'noah-obafemi',
    name: 'Surv. Noah Obafemi',
    credentials: 'MSc, MBA, MNIS',
    role: 'Managing Director & Principal Surveyor',
    summary: 'Provides strategic leadership, technical direction and client engagement.',
    bio: 'Surv. Noah Obafemi is a Registered Surveyor, Geospatial Consultant and Business Development Professional with experience across surveying and mapping, geospatial technology, precision agriculture, equipment distribution and technical consultancy. His professional background across Nigeria and African markets combines technical expertise with strategic business leadership, guiding Arkelon Nexus Limited’s focus on innovation, professional excellence and customer success.',
  },
  {
    slug: 'semiu-opeyemi',
    name: 'Semiu Opeyemi Olalekan',
    credentials: 'ANIS',
    role: 'Head of Projects & Positioning Engineer',
    summary: 'Supports survey operations, positioning solutions and project coordination.',
  },
  {
    slug: 'oluwatofunmi-obafemi',
    name: 'Oluwatofunmi Obafemi',
    credentials: 'BSc, MIT',
    role: 'Administrative & Client Support Officer',
    summary: 'Supports business administration and client coordination.',
  },
  {
    slug: 'victor-olayinka',
    name: 'Victor Olayinka',
    credentials: 'BSc, AWS Cert., Arch.',
    role: 'Software Engineer & Technology Consultant',
    summary: 'Supports technology development and digital workflows.',
  },
  {
    slug: 'deborah-omotuyi',
    name: 'Deborah Omotuyi',
    credentials: 'BSc, Graphics Cert.',
    role: 'Corporate Communications & Public Relations Lead',
    summary: 'Supports brand communication and stakeholder engagement.',
  },
  {
    slug: 'emmanuel-lewu',
    name: 'Emmanuel Lewu',
    credentials: 'ACA, ANIM',
    role: 'Consulting Accountant & Financial Advisor',
    summary: 'Supports financial oversight and advisory activities.',
  },
];
