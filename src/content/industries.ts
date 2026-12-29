import type { ImageAsset } from '@/types/media';

/**
 * The six "Industries We Serve" landing pages (/services/industries/<slug>), from the
 * client's Industries developer brief (December 2026). Page images are illustrative,
 * AI-generated scenes, not photographs of Arkelon projects, staff or clients.
 */

export interface IndustrySolution {
  title: string;
  text: string;
}

export interface IndustryFaq {
  question: string;
  answer: string;
}

export interface Industry {
  slug: string;
  title: string;
  tagline: string;
  /** Illustrative page image (764 × ~337). */
  image: ImageAsset;
  /** Designed banner artwork used for the home page card (its text is part of the artwork). */
  cardImage: ImageAsset;
  /** One sentence under the home page card. */
  cardText: string;
  overview: string;
  audience: string;
  solutions: readonly IndustrySolution[];
  value: string;
  deliverables: readonly string[];
  technology: string;
  faqs: readonly IndustryFaq[];
  /** Final call-to-action button label (links to the Project Enquiry form). */
  ctaLabel: string;
  /** Show "Request a Demo" beside the main call to action. */
  offersDemo?: boolean;
  /** Service anchors on /services this industry relies on. */
  serviceSlugs: readonly string[];
  /** Two related industry slugs for the "Related industries" links. */
  related: readonly [string, string];
  seoTitle: string;
  metaDescription: string;
}

export const industries: readonly Industry[] = [
  {
    slug: 'infrastructure-construction',
    title: 'Infrastructure & Construction',
    tagline: 'Build with confidence. Deliver with precision.',
    image: {
      src: '/images/industries/pages/infrastructure-construction',
      alt: 'Survey professionals in protective equipment working near a highway bridge construction site in a Nigerian-inspired setting.',
    },
    cardImage: {
      src: '/images/industries/infrastructure-and-construction',
      alt: 'Infrastructure & Construction: precision geospatial solutions for sustainable development',
    },
    cardText:
      'Accurate spatial data and survey support for infrastructure planning, construction and handover.',
    overview:
      'From preliminary planning to construction and asset handover, Arkelon Nexus Limited supports infrastructure and built-environment projects with reliable spatial data, professional surveying and modern positioning technology. We help engineering teams, contractors and project owners understand site conditions, establish dependable control and make informed decisions throughout the project lifecycle.',
    audience:
      'Civil engineering contractors, infrastructure developers, consultants, project managers, transport and utility infrastructure operators.',
    solutions: [
      {
        title: 'Topographic and engineering surveys',
        text: 'Capture existing terrain, structures and site features for design and construction planning.',
      },
      {
        title: 'Survey control and setting out',
        text: 'Establish project control and transfer approved design positions and levels to the site.',
      },
      {
        title: 'Route and corridor surveys',
        text: 'Map road, rail, drainage and utility corridors for alignment planning.',
      },
      {
        title: 'Construction monitoring and as-built surveys',
        text: 'Document progress and compare constructed features against approved design data.',
      },
      {
        title: 'UAV mapping and 3D documentation',
        text: 'Capture aerial or point-cloud data where appropriate, subject to access, permissions and project requirements.',
      },
    ],
    value:
      'Improve design coordination, support accurate execution, identify discrepancies early and maintain dependable records for project handover.',
    deliverables: [
      'Control-point schedules',
      'Topographic plans',
      'Digital terrain models',
      'Profiles and cross-sections',
      'As-built drawings',
      'Progress maps',
      'Survey reports',
    ],
    technology:
      'GNSS receivers and base stations (HORUS, X1 Pro, XBase); STSA9 total station; H1/H2 laser scanners, where suited to the task.',
    faqs: [
      {
        question: 'Can you work with our design team?',
        answer:
          'Yes. We coordinate agreed survey control, formats, tolerances and deliverables with the project team.',
      },
      {
        question: 'Can you support both planning and construction?',
        answer:
          'Yes. Survey support may range from initial mapping to setting out and as-built documentation, depending on scope.',
      },
    ],
    ctaLabel: 'Discuss Your Infrastructure Project',
    serviceSlugs: [
      'engineering-and-construction-support',
      'surveying-and-mapping',
      'gnss-and-positioning-technologies',
      'geospatial-consultancy',
    ],
    related: ['land-development-real-estate', 'government-institutions-utilities'],
    seoTitle: 'Infrastructure & Construction Surveying in Nigeria',
    metaDescription:
      'Discover Arkelon Nexus engineering surveys, construction control, setting out, route mapping and geospatial support for infrastructure projects in Nigeria.',
  },
  {
    slug: 'oil-gas-energy',
    title: 'Oil, Gas & Energy',
    tagline: 'Reliable spatial intelligence for critical assets.',
    image: {
      src: '/images/industries/pages/oil-gas-energy',
      alt: 'Survey professional in protective equipment near industrial tanks and pipework in a Nigerian-inspired energy facility.',
    },
    cardImage: {
      src: '/images/industries/oil-gas-and-energy',
      alt: 'Oil, Gas & Energy: powering a sustainable future',
    },
    cardText:
      'Reliable surveying, mapping and spatial intelligence for energy infrastructure and assets.',
    overview:
      'Arkelon Nexus Limited provides geospatial and positioning support for oil, gas and energy projects, from site reconnaissance and corridor mapping to asset documentation. Our approach combines professional survey methods, coordinated data management and fit-for-purpose technologies to support planning, engineering and asset management in demanding environments.',
    audience:
      'Energy operators, engineering procurement and construction contractors, pipeline developers, renewable energy developers, facility managers and technical consultants.',
    solutions: [
      {
        title: 'Route and corridor mapping',
        text: 'Survey pipeline, cable, access and transmission corridors for planning and engineering.',
      },
      {
        title: 'Facility and site surveys',
        text: 'Capture terrain, existing infrastructure and site features for design support and expansion planning.',
      },
      {
        title: 'Control and positioning',
        text: 'Establish or verify project control for reliable georeferencing and survey coordination.',
      },
      {
        title: 'Asset mapping and GIS',
        text: 'Develop spatial inventories of facilities and authorised assets to support operations and maintenance.',
      },
      {
        title: '3D documentation and as-built surveys',
        text: 'Document physical assets and compare agreed as-built features with design data, subject to site access and safety requirements.',
      },
    ],
    value:
      'Support informed engineering decisions, reduce data inconsistencies, strengthen asset visibility and improve coordination across project teams.',
    deliverables: [
      'Route plans',
      'Alignment profiles',
      'Control schedules',
      'Asset GIS layers',
      'As-built drawings',
      'Point clouds where applicable',
      'Technical reports',
    ],
    technology:
      'GNSS receivers, XBase RTK base station, total stations, and H1/H2 laser scanners for suitable areas. Equipment deployment depends on hazard classification and client authorisation.',
    faqs: [
      {
        question: 'Can you operate at sensitive industrial sites?',
        answer:
          'Only following client approval, applicable permits, site induction and an agreed HSE plan; equipment suitability must be verified for hazardous areas.',
      },
      {
        question: 'Can deliverables integrate with our existing GIS or CAD?',
        answer:
          'We can agree coordinate systems, attribute structures and compatible formats before mobilising.',
      },
    ],
    ctaLabel: 'Discuss Your Energy Project',
    serviceSlugs: [
      'surveying-and-mapping',
      'engineering-and-construction-support',
      'gis-and-spatial-intelligence',
      'gnss-and-positioning-technologies',
    ],
    related: ['infrastructure-construction', 'water-marine-coastal'],
    seoTitle: 'Oil, Gas & Energy Geospatial Solutions in Nigeria',
    metaDescription:
      'Explore route surveys, facility mapping, positioning and GIS asset documentation for oil, gas and energy projects in Nigeria.',
  },
  {
    slug: 'water-marine-coastal',
    title: 'Water, Marine & Coastal',
    tagline: 'Precision across land, water and the coastline.',
    image: {
      src: '/images/industries/pages/water-marine-coastal',
      alt: 'Lifejacketed survey crew on a small workboat in a lagoon setting inspired by coastal Nigeria.',
    },
    cardImage: {
      src: '/images/industries/water-marine-coasts-and-ports-v2',
      alt: 'Water, Marine, Coasts & Ports: mapping our waters and coastlines',
    },
    cardText: 'Integrated land and water mapping for waterfront, dredging and coastal development.',
    overview:
      'Arkelon Nexus Limited supports coastal, inland-water and marine development through integrated hydrographic and land surveying services. By combining accurate positioning, depth observations and terrain mapping, we help clients understand waterbody conditions, plan waterfront infrastructure and manage coastal or marine assets with reliable geospatial information.',
    audience:
      'Port and terminal operators, dredging contractors, marine engineers, waterfront developers, coastal planners, environmental consultants and public authorities.',
    solutions: [
      {
        title: 'Bathymetric and hydrographic surveys',
        text: 'Measure water depths and seabed or riverbed form using suitable echo sounding and positioning systems.',
      },
      {
        title: 'Shoreline and adjoining land surveys',
        text: 'Map water banks, coastal features, benchmarks and adjoining terrain in a coordinated reference system.',
      },
      {
        title: 'Dredging and reclamation support',
        text: 'Provide pre- and post-work survey surfaces and volume calculations where scope and data coverage permit.',
      },
      {
        title: 'Coastal mapping and monitoring',
        text: 'Support repeat observations of shoreline and terrain change for planning and environmental studies.',
      },
      {
        title: 'Marine spatial data and reporting',
        text: 'Produce charts, depth contours, profiles and georeferenced outputs with documented reference data and quality checks.',
      },
    ],
    value:
      'Improve understanding of waterbody conditions, strengthen planning for marine works and provide a reliable basis for monitoring and evaluation.',
    deliverables: [
      'Reduced depth points',
      'Bathymetric plans',
      'Depth contours',
      'Cross-sections',
      'Terrain or bed models',
      'Survey metadata',
      'Volume comparisons where commissioned',
    ],
    technology:
      'GNSS positioning equipment; suitable echo sounders, water-level observation equipment and survey vessels sourced or deployed as appropriate.',
    faqs: [
      {
        question: 'Can you combine land and water surveys?',
        answer:
          'Yes. We can coordinate shoreline, adjoining land and bathymetric observations using an agreed horizontal and vertical reference framework.',
      },
      {
        question: 'How are water levels handled?',
        answer:
          'The method is selected to suit the site and project datum, including water-level observations and appropriate reduction procedures where required.',
      },
    ],
    ctaLabel: 'Discuss Your Marine or Coastal Project',
    serviceSlugs: [
      'hydrographic-surveying',
      'surveying-and-mapping',
      'gis-and-spatial-intelligence',
      'geospatial-consultancy',
    ],
    related: ['oil-gas-energy', 'infrastructure-construction'],
    seoTitle: 'Hydrographic & Coastal Survey Solutions in Nigeria',
    metaDescription:
      'Arkelon Nexus supports bathymetric surveys, shoreline mapping, dredging surveys and coastal monitoring across suitable Nigerian project sites.',
  },
  {
    slug: 'land-development-real-estate',
    title: 'Land Development & Real Estate',
    tagline: 'Understand the land. Develop with confidence.',
    image: {
      src: '/images/industries/pages/land-development-real-estate',
      alt: 'Survey professional using a GNSS pole beside a developing residential estate in a Lagos-inspired setting.',
    },
    cardImage: {
      src: '/images/industries/land-development-and-real-estate-cadastral-v2',
      alt: 'Land Development & Real Estate (Cadastral): building spaces, creating value',
    },
    cardText: 'Reliable land information for property planning, site development and execution.',
    overview:
      'Accurate land information is essential to responsible development. Arkelon Nexus Limited supports property owners, developers, planners and consultants with professional surveying, topographic data and spatial intelligence that help clarify site constraints, guide layouts and inform development decisions from feasibility through execution.',
    audience:
      'Real estate developers, property owners, estate managers, architects, town planners, civil engineers and land development consultants.',
    solutions: [
      {
        title: 'Boundary and cadastral surveying',
        text: 'Provide appropriate boundary survey services through registered professionals, subject to records and applicable requirements.',
      },
      {
        title: 'Topographic and terrain mapping',
        text: 'Capture levels, slopes, existing features and drainage characteristics for site planning and design.',
      },
      {
        title: 'Layout and subdivision support',
        text: 'Provide survey information and setting out for approved layouts and subdivision proposals.',
      },
      {
        title: 'Site feasibility and spatial analysis',
        text: 'Assess terrain, access and mapped constraints using available data; identify matters requiring further specialist investigations.',
      },
      {
        title: 'Construction and as-built documentation',
        text: 'Support site execution with control, setting out and records of completed physical features.',
      },
    ],
    value:
      'Support better due diligence, informed design, efficient land development and clearer coordination among technical professionals.',
    deliverables: [
      'Survey plans',
      'Coordinate lists',
      'Contour maps',
      'Terrain models',
      'Layout support drawings',
      'As-built documentation',
      'GIS/CAD files as agreed',
    ],
    technology:
      'GNSS base and rover kits, HORUS or X1 Pro receivers, total stations and handheld 3D scanners, selected for the application.',
    faqs: [
      {
        question: 'Does a survey establish legal ownership?',
        answer:
          'A survey documents spatial and boundary information; legal title and ownership must be verified separately through the appropriate processes.',
      },
      {
        question: 'Can you provide survey data for architects and planners?',
        answer:
          'Yes. We can agree drawing scales, coordinate systems and CAD/GIS formats for integration into the design workflow.',
      },
    ],
    ctaLabel: 'Discuss Your Land Development Project',
    serviceSlugs: [
      'surveying-and-mapping',
      'engineering-and-construction-support',
      'gis-and-spatial-intelligence',
      'geospatial-consultancy',
    ],
    related: ['infrastructure-construction', 'government-institutions-utilities'],
    seoTitle: 'Land Development & Real Estate Surveying in Nigeria',
    metaDescription:
      'Professional boundary, topographic, layout and geospatial survey support for property and real estate development in Nigeria.',
  },
  {
    slug: 'agriculture-agribusiness',
    title: 'Agriculture & Agribusiness',
    tagline: 'Smarter farming begins with precise information.',
    image: {
      src: '/images/industries/pages/agriculture-agribusiness',
      alt: 'Mechanized Nigerian-inspired crop farm with tractor, cultivated rows and an agricultural professional.',
    },
    cardImage: {
      src: '/images/industries/agriculture-and-agribusiness',
      alt: 'Agriculture & Agribusiness: cultivating growth, feeding the future',
    },
    cardText:
      'Geospatial mapping and precision farming technology for productive agricultural operations.',
    overview:
      'Arkelon Nexus Limited supports agricultural enterprises with geospatial mapping, advanced positioning and precision farming technologies that help farmers understand their land and improve operational efficiency. Through our SingularXYZ partnership, we provide access to suitable guidance, auto-steering and land levelling solutions alongside professional mapping, deployment support and practical training.',
    audience:
      'Commercial farms, plantations, agribusinesses, agricultural contractors, farm managers, cooperatives and agricultural institutions.',
    solutions: [
      {
        title: 'Farm mapping and field boundaries',
        text: 'Map field extents, access tracks, drainage features and management zones for planning.',
      },
      {
        title: 'Terrain, slope and drainage analysis',
        text: 'Develop terrain models and slope maps to support land preparation, irrigation planning and erosion-control decisions.',
      },
      {
        title: 'Precision guidance and auto-steering',
        text: 'Recommend suitable GNSS-based guidance and steering solutions after assessing machinery, correction sources and operational needs.',
      },
      {
        title: 'GNSS land levelling',
        text: 'Support selection, setup and training for compatible land levelling systems.',
      },
      {
        title: 'Installation, commissioning and training',
        text: 'Coordinate equipment deployment with appropriate technical expertise and provide operator guidance, subject to site and machine compatibility.',
      },
    ],
    value:
      'Support efficient field operations, reduce avoidable overlap, improve repeatability and provide better information for farm planning. Actual benefits depend on site and operating conditions.',
    deliverables: [
      'Field boundary maps',
      'Terrain and slope models',
      'Drainage-planning information',
      'Equipment compatibility assessment',
      'Commissioning and training records as commissioned',
    ],
    technology:
      'SingularXYZ SAgro180/SAgro200 auto-steering, SL100 land levelling, XBase and suitable GNSS receivers; confirm compatibility, correction availability and model specifications before purchase.',
    faqs: [
      {
        question: 'Will auto-steering fit our existing tractors?',
        answer:
          'Compatibility depends on model, year, steering configuration and correction infrastructure. We recommend technical assessment before procurement.',
      },
      {
        question: 'Can you support existing RTK infrastructure?',
        answer:
          'Potentially. We verify correction format, communication method, radio compatibility and field conditions before recommending integration.',
      },
    ],
    ctaLabel: 'Discuss Your Precision Agriculture Needs',
    offersDemo: true,
    serviceSlugs: [
      'precision-agriculture-solutions',
      'surveying-and-mapping',
      'gnss-and-positioning-technologies',
      'equipment-supply-and-technical-support',
      'capacity-development-and-training',
    ],
    related: ['land-development-real-estate', 'government-institutions-utilities'],
    seoTitle: 'Precision Agriculture & Farm Mapping Solutions in Nigeria',
    metaDescription:
      'Explore farm mapping, GNSS guidance, auto-steering, land levelling, installation and operator training through Arkelon Nexus and SingularXYZ.',
  },
  {
    slug: 'government-institutions-utilities',
    title: 'Government, Institutions & Utilities',
    tagline: 'Better spatial information for better public decisions.',
    image: {
      src: '/images/industries/pages/government-institutions-utilities',
      alt: 'Professionals inspecting a road and utility corridor near civic buildings in a Nigerian-inspired urban environment.',
    },
    cardImage: {
      src: '/images/industries/government-institutions-and-utilities',
      alt: 'Government, Institutions & Utilities: serving public needs with precision',
    },
    cardText:
      'Reliable spatial data and technology for public infrastructure, utilities and institutional capacity.',
    overview:
      'Arkelon Nexus Limited supports public agencies, institutions and utility operators with reliable spatial data, geospatial technology and professional capacity development. Our work is designed to help decision-makers understand assets, plan infrastructure, coordinate field information and make better use of geographic data across departments and programmes.',
    audience:
      'Government ministries and agencies, local authorities, academic and research institutions, electricity and water utilities, planning organisations and development partners.',
    solutions: [
      {
        title: 'Asset mapping and GIS databases',
        text: 'Capture and organise authorised asset locations and relevant attributes for planning and maintenance.',
      },
      {
        title: 'Infrastructure and utility corridor surveys',
        text: 'Map corridors, access routes and physical features for project planning and asset documentation.',
      },
      {
        title: 'Spatial analysis and decision support',
        text: 'Produce maps and spatial analyses supporting service delivery, development planning and resource allocation.',
      },
      {
        title: 'Positioning technology and field data collection',
        text: 'Advise on suitable GNSS and data collection workflows, subject to requirements and technical compatibility.',
      },
      {
        title: 'Institutional training and consultancy',
        text: 'Support staff capacity development through practical training, implementation guidance and knowledge transfer.',
      },
    ],
    value:
      'Improve asset visibility, support evidence-based planning, strengthen coordination and build internal geospatial capability.',
    deliverables: [
      'Georeferenced inventories',
      'GIS databases and maps',
      'Survey control and plans',
      'Spatial analysis reports',
      'Equipment deployment recommendations',
      'Training materials',
    ],
    technology:
      'GNSS receivers and base stations; SC260/SC300 data collectors; suitable GIS field terminals; total stations and training solutions as required.',
    faqs: [
      {
        question: 'Can you work with our existing GIS platform?',
        answer:
          'We can agree required data formats, schemas, access controls and interoperability at project inception.',
      },
      {
        question: 'Can you provide staff training?',
        answer:
          'Yes. Training can be scoped to the equipment, workflow, user roles and operational objectives of the institution.',
      },
    ],
    ctaLabel: 'Discuss Your Institutional or Utility Project',
    serviceSlugs: [
      'gis-and-spatial-intelligence',
      'surveying-and-mapping',
      'geospatial-consultancy',
      'gnss-and-positioning-technologies',
      'capacity-development-and-training',
    ],
    related: ['infrastructure-construction', 'water-marine-coastal'],
    seoTitle: 'Government, Institutional & Utility Geospatial Solutions in Nigeria',
    metaDescription:
      'GIS asset mapping, utility surveys, spatial decision support, positioning solutions and geospatial training for public and institutional clients.',
  },
];

/** Home page card order (matches the designed artwork layout). */
export const homeIndustryOrder = [
  'land-development-real-estate',
  'infrastructure-construction',
  'water-marine-coastal',
  'oil-gas-energy',
  'agriculture-agribusiness',
  'government-institutions-utilities',
] as const;

export function findIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
