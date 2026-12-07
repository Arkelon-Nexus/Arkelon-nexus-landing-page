import type { CoreValue, TeamMember } from '@/types/content';

/** Home page "Who Are We?" copy. */
export const homeIntroParagraphs: readonly string[] = [
  'ARKELON NEXUS LIMITED was incorporated on 20 July 2023, under the Companies and Allied Matters Act 2020. The company was established in response to the growing demand for accurate geospatial data, reliable positioning technologies, smart infrastructure intelligence, and practical technology deployment support across Africa.',
  'ARKELON NEXUS LIMITED is a Nigerian geospatial technology and solutions company established to help organisations plan, execute and optimise projects through accurate spatial data, professional surveying and mapping, GIS and spatial intelligence, hydrographic surveying, engineering and construction support, precision agriculture, GNSS and positioning technologies, geospatial consultancy, equipment supply, technical support and capacity development.',
];

/** About page "Who Are We?" copy. */
export const aboutIntroParagraphs: readonly string[] = [
  'Arkelon Nexus Limited is a Nigerian geospatial technology and solutions company established to help organisations plan, execute and optimise projects through accurate spatial data, professional surveying expertise, advanced positioning technologies and practical technical support. The company provides integrated solutions across surveying and mapping, GIS and spatial intelligence, hydrographic surveying, engineering and construction support, precision agriculture, GNSS and positioning technologies, geospatial consultancy, equipment supply, technical support and capacity development.',
  'Our work is built around a simple but powerful conviction: better decisions begin with reliable data. Whether the requirement is a boundary survey for property documentation, a bathymetric survey for waterfront planning, a GNSS solution for field productivity, a GIS database for asset intelligence or a precision agriculture system for farm modernisation, Arkelon Nexus Limited brings together technical competence, project discipline and client focused execution.',
  'The company’s strength is reinforced by the professional experience of its principal and technical network across land surveying, hydrography, engineering survey, GIS, aerial mapping, precision agriculture, machine control, equipment supply, technical sales, partner management and project consulting across Nigeria and wider African markets.',
];

export const mission =
  'To deliver innovative geospatial solutions, professional expertise, advanced technologies, and capacity-building services that enable our clients to make informed decisions, execute projects efficiently, and achieve lasting value.';

export const vision =
  'To be Africa’s most trusted geospatial technology and solutions company, empowering sustainable development through precision, innovation, and transformative intelligence.';

/** P.R.E.C.I.S.E. — the acronym is derived from these letters, so order matters. */
export const coreValues: readonly CoreValue[] = [
  {
    letter: 'P',
    title: 'Professionalism',
    description:
      'We uphold high standards of technical competence, ethics, accountability and corporate responsibility in every engagement.',
  },
  {
    letter: 'R',
    title: 'Reliability',
    description:
      'We deliver dependable services, accurate outputs and responsive support that clients can confidently build decisions upon.',
  },
  {
    letter: 'E',
    title: 'Excellence',
    description:
      'We pursue quality, precision and continuous improvement from field operations to final deliverables.',
  },
  {
    letter: 'C',
    title: 'Customer Success',
    description:
      'We measure success by the value our work creates for our clients, their projects and their long-term operations.',
  },
  {
    letter: 'I',
    title: 'Innovation',
    description:
      'We embrace modern geospatial technologies, creative problem-solving and smarter workflows to improve project outcomes.',
  },
  {
    letter: 'S',
    title: 'Safety',
    description:
      'We believe no project is truly successful without conscious safety, responsible execution and risk-aware field practice.',
  },
  {
    letter: 'E',
    title: 'Empowerment',
    description:
      'We invest in knowledge transfer, training, partnerships and capacity development to strengthen clients and industry stakeholders.',
  },
];

export const coreValuesAcronym = coreValues.map((value) => `${value.letter}.`).join('');

export const team: readonly TeamMember[] = [
  {
    slug: 'noah-obafemi',
    role: 'Principal Surveyor/ Managing Director',
    name: 'Surv. Noah Obafemi, MSc., MBA, MNIS',
  },
  {
    slug: 'semiu-opeyemi',
    role: 'Head of Projects/ Positioning Engineer',
    name: 'Semiu Opeyemi Olakan, ANIS',
  },
  {
    slug: 'oluwatofunmi-obafemi',
    role: 'Administrative Officer/ Support Assistant',
    name: 'Oluwatofunmi Obafemi, BSc., MIT',
  },
  {
    slug: 'victor-olayinka',
    role: 'Software Engineer/ Technology Consultant',
    name: 'Victor Olayinka, BSc., AWS Cert., Arch.',
  },
  {
    slug: 'deborah-omotuyi',
    role: 'Corporate Public Relations Lead',
    name: 'Deborah Omotuyi, BSc., Graphics Cert.',
  },
  {
    slug: 'emmanuel-lewu',
    role: 'Consultancy Accountant/ Financial Advisor',
    name: 'Emmanuel Lewu, ACA, ANIM',
  },
];
