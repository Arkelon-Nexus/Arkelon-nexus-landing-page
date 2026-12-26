import type { Service } from '@/types/content';

/**
 * The nine service lines, in design order (Home tiles, Services page, footer).
 * Services page copy follows the client's "Our Services" developer brief (December 2026).
 * Slugs are the /services#<slug> anchors used across the site: never rename them.
 * Link paths are literal (not imported from config) so `npm run assets:check` can load
 * this module directly in Node; keep them in step with `routes` / `contactTopicHref`.
 */
export const services: readonly Service[] = [
  {
    slug: 'surveying-and-mapping',
    title: 'Surveying & Mapping',
    tagline: 'Reliable measurements. Clearer land and development decisions.',
    imageAlt: 'Surveyor in a hard hat sighting through a total station on a yellow tripod',
    description:
      'We provide professional land surveying and mapping services that help clients understand site conditions, define boundaries, plan developments and document physical assets. We combine appropriate ground-based and aerial survey methods to produce dependable spatial information for property, design and infrastructure requirements.',
    summary:
      'We provide professional cadastral, boundary, topographic, layout, as-built and route survey services for land development',
    highlights: [
      'Cadastral and boundary surveys, subject to applicable requirements',
      'Topographic, detail and site surveys',
      'Route, corridor and utility surveys',
      'UAV-based mapping and ground control, where appropriate',
      'Survey plans, terrain models and georeferenced CAD/GIS data',
    ],
    deliverables:
      'Survey plans, coordinate schedules, topographic drawings, contours, terrain models and survey reports, as agreed.',
    cta: { label: 'Discuss a Survey Project', href: '/project-enquiry' },
  },
  {
    slug: 'gis-and-spatial-intelligence',
    title: 'GIS & Spatial Intelligence',
    tagline: 'Turn location data into actionable intelligence.',
    imageAlt: 'Analyst presenting a GIS heat map on a wall screen to a team with field tablets',
    description:
      'We use Geographic Information Systems (GIS), spatial analysis and digital mapping to help organisations understand their assets, identify patterns, monitor change and make informed decisions. We organise and interpret spatial data to support planning, operations and long-term asset management.',
    summary:
      'We transform spatial data into actionable intelligence through GIS analysis, database development',
    highlights: [
      'GIS database design, data conversion and spatial analysis',
      'Digital mapping, asset inventories and location intelligence',
      'Remote sensing and satellite imagery interpretation',
      'Terrain, land-use and change analysis',
      'Decision-support maps, dashboards and spatial reporting',
    ],
    deliverables:
      'Geodatabases, interactive or static maps, georeferenced imagery, spatial analyses and dashboards in agreed formats.',
    cta: { label: 'Discuss Your GIS Requirements', href: '/project-enquiry' },
  },
  {
    slug: 'hydrographic-surveying',
    title: 'Hydrographic & Bathymetric Surveying',
    tagline: 'Understand the underwater environment with confidence.',
    imageAlt: 'Survey crew aboard a boat fitted with a GNSS antenna during a hydrographic survey',
    description:
      'We provide hydrographic and bathymetric survey services to support waterfront development, dredging, marine infrastructure, inland waterways and environmental planning. We integrate suitable depth measurement, positioning and water-level observations to deliver spatial information referenced to an agreed horizontal and vertical datum.',
    summary:
      'We deliver bathymetric and hydrographic survey support for waterfronts, lagoons, ports, dredging projects',
    highlights: [
      'Bathymetric survey and depth modelling',
      'Pre- and post-dredging survey and volume assessment support',
      'Shoreline, waterfront and lagoon mapping',
      'Channel, sedimentation and marine infrastructure survey support',
      'Tidal or water-level observations and survey quality checks, as required',
    ],
    deliverables:
      'Depth soundings, bathymetric plans, profiles, seabed models, volume estimates where scoped, and hydrographic reports.',
    cta: { label: 'Discuss a Hydrographic Project', href: '/project-enquiry' },
  },
  {
    slug: 'engineering-and-construction-support',
    title: 'Engineering & Construction Survey Support',
    tagline: 'Keep construction aligned with design intent.',
    imageAlt: 'Engineers reviewing drawings at a bridge construction site',
    description:
      'We support engineering teams, contractors and project owners with reliable survey control, setting-out, construction verification and as-built documentation. Our services help coordinate site information, identify positional discrepancies and support project delivery from planning through handover.',
    summary: 'We support engineering and construction projects with survey control',
    highlights: [
      'Establishment and verification of survey control',
      'Setting-out of approved designs, alignments and levels',
      'Construction monitoring and agreed tolerance checks',
      'Earthwork measurement, profiles and quantity survey support',
      'As-built surveys, laser scanning and 3D documentation where scoped',
    ],
    deliverables:
      'Control-point records, setting-out schedules, profiles, cross-sections, as-built drawings and verification reports.',
    cta: { label: 'Discuss Your Construction Project', href: '/project-enquiry' },
  },
  {
    slug: 'precision-agriculture-solutions',
    title: 'Precision Agriculture Solutions',
    tagline: 'Smarter field operations through precise positioning.',
    imageAlt: 'GNSS-guided tractor working a planted field',
    description:
      'We help farms and agricultural enterprises adopt geospatial technologies for better field planning, efficient machine operations and informed land management. Our solutions combine farm mapping, positioning technology, and practical advisory, installation, and operator training tailored to your equipment and farming workflow.',
    summary:
      'We support modern agriculture with positioning, mapping, machine control, and precision farming solutions',
    highlights: [
      'Farm boundary, terrain and field mapping',
      'GNSS guidance and auto-steering solutions',
      'Land levelling and machine-control advisory',
      'Compatibility assessment, system configuration and commissioning',
      'Operator training and technical support',
    ],
    deliverables:
      'Farm maps and terrain data, equipment recommendations, agreed installation and commissioning records, and operator training.',
    cta: { label: 'Discuss Precision Agriculture Needs', href: '/project-enquiry' },
    related: [{ label: 'Request a Demo', href: '/contact?topic=demo#contact-form' }],
  },
  {
    slug: 'gnss-and-positioning-technologies',
    title: 'GNSS & Positioning Technologies',
    tagline: 'Build dependable positioning workflows.',
    imageAlt: 'GNSS receiver and field controller on a pole over farmland',
    description:
      'We advise on and support Global Navigation Satellite System (GNSS) technologies for survey, construction, GIS and agriculture. From system selection to configuration and workflow integration, we help clients identify solutions suited to their accuracy needs, operating environment and existing infrastructure.',
    summary:
      'Through direct industry experience and OEM partnerships, we advise, supply, and support GNSS and positioning technology',
    highlights: [
      'GNSS base and rover system selection and configuration',
      'Real-Time Kinematic (RTK) positioning workflows',
      'UHF (Ultra High Frequency) radio and NTRIP (Networked Transport of RTCM via Internet Protocol) correction integration assessment',
      'Coordinate systems, control and field software workflows',
      'System verification, troubleshooting and user familiarisation',
    ],
    deliverables:
      'Positioning system recommendations, agreed configuration and compatibility checks, workflow guidance and user orientation.',
    cta: { label: 'Explore GNSS Equipment', href: '/products' },
    related: [
      { label: 'Discuss a Positioning Requirement', href: '/project-enquiry' },
      { label: 'Technical Support', href: '/contact?topic=support#contact-form' },
    ],
  },
  {
    slug: 'geospatial-consultancy',
    title: 'Geospatial Consultancy',
    tagline: 'Make the right technical decisions before you invest.',
    imageAlt: 'Consultant briefing a field team over maps and a laptop',
    description:
      'We provide independent professional and technical advice to help organisations define geospatial requirements, evaluate technologies, plan projects and establish effective spatial data workflows. We support clients from initial scoping and procurement preparation through implementation and quality review.',
    summary:
      'We provide technical advisory and project consulting services for organisations requiring geospatial planning',
    highlights: [
      'Project scoping, technical specifications and methodology',
      'Technical tender and proposal development support',
      'Survey, GIS and positioning workflow design',
      'Technology evaluation and implementation planning',
      'Quality assurance and quality control (QA/QC) planning and data review',
    ],
    deliverables:
      'Scope of work, technical specifications, method statements, evaluation matrices, implementation recommendations and advisory reports.',
    cta: { label: 'Request a Consultation', href: '/contact' },
  },
  {
    slug: 'equipment-supply-and-technical-support',
    title: 'Equipment Supply & Technical Support',
    tagline: 'Go beyond procurement: choose, deploy and use technology with confidence.',
    imageAlt: 'Technician setting up a GNSS receiver beside a rugged equipment case',
    description:
      'As the Exclusive Authorised Distributor of SingularXYZ products in Nigeria, Arkelon Nexus Limited provides equipment selection, supply coordination and technical support for surveying and geospatial professionals. We help clients identify suitable equipment, understand its capabilities and plan effective deployment, training and ongoing support.',
    summary: 'We support clients beyond procurement by providing equipment selection',
    highlights: [
      'GNSS receivers, total stations, data collectors and laser scanners',
      'Precision agriculture guidance and positioning solutions',
      'Other survey equipment requirements assessed and sourced subject to availability',
      'Configuration, installation and operational familiarisation',
      'Troubleshooting, warranty coordination and after-sales support within agreed terms',
    ],
    deliverables:
      'Technical recommendations, itemised quotation, confirmed lead time, warranty information and support scope.',
    cta: { label: 'Explore Products & Equipment', href: '/products' },
    related: [
      { label: 'Request Equipment Pricing', href: '/talk-to-sales' },
      { label: 'Technical Support', href: '/contact?topic=support#contact-form' },
    ],
  },
  {
    slug: 'capacity-development-and-training',
    title: 'Capacity Development & Training',
    tagline: 'Empower people to make the most of geospatial technology.',
    imageAlt: 'Trainer teaching a GIS session to a class with laptops',
    description:
      'We provide practical training and knowledge transfer to help professionals, institutions and operational teams adopt effective surveying, GIS and positioning workflows. Programmes are tailored to participant experience, equipment, project requirements and agreed learning objectives.',
    summary:
      'We believe technology only delivers value when people know how to use it. Arkelon Nexus Limited provides',
    highlights: [
      'Field-to-finish surveying workflows and quality checks',
      'GNSS receivers, total stations and field software operation',
      'GIS, mapping and CAD data workflows',
      'Precision agriculture system orientation and operator training',
      'Client-specific workshops and hands-on technical familiarisation',
    ],
    deliverables:
      'Agreed training plan, practical exercises, learning materials and participation records where applicable.',
    cta: { label: 'Request a Training Programme', href: '/contact?topic=training#contact-form' },
  },
];
