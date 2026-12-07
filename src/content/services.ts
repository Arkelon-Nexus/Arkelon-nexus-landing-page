import type { Service } from '@/types/content';

/** The nine service lines, in design order (Home tiles, Services page, footer). */
export const services: readonly Service[] = [
  {
    slug: 'surveying-and-mapping',
    title: 'Surveying & Mapping',
    imageAlt: 'Surveyor in a hard hat sighting through a total station on a yellow tripod',
    description:
      'We provide professional cadastral, boundary, topographic, layout, as-built and route survey services for land development, property documentation, infrastructure planning, engineering design and construction support. We prepare our outputs with attention to legal accuracy, field reliability, CAD/GIS compatibility, and client decision needs.',
  },
  {
    slug: 'gis-and-spatial-intelligence',
    title: 'GIS & Spatial Intelligence',
    imageAlt: 'Analyst presenting a GIS heat map on a wall screen to a team with field tablets',
    description:
      'We transform spatial data into actionable intelligence through GIS analysis, database development, digital mapping, asset enumeration, terrain modelling, location intelligence and geospatial visualisation. Our GIS services help organisations see patterns, manage assets, monitor change and make better operational decisions.',
  },
  {
    slug: 'hydrographic-surveying',
    title: 'Hydrographic Surveying',
    imageAlt: 'Survey crew aboard a boat fitted with a GNSS antenna during a hydrographic survey',
    description:
      'We deliver bathymetric and hydrographic survey support for waterfronts, lagoons, ports, dredging projects, marine infrastructure, shoreline planning and environmental studies. Our experience includes data processing, chart preparation, depth modelling and bathymetric outputs using tools such as CAD, ArcGIS Pro, Surfer and Excel.',
  },
  {
    slug: 'engineering-and-construction-support',
    title: 'Engineering & Construction Support',
    imageAlt: 'Engineers reviewing drawings at a bridge construction site',
    description:
      'We support engineering and construction projects with survey control, alignment checks, setting-out, deformation/level monitoring, route surveys, earthwork information, as-built documentation and quality-controlled geospatial deliverables. We aim to keep projects correctly positioned from design through completion.',
  },
  {
    slug: 'precision-agriculture-solutions',
    title: 'Precision Agriculture Solutions',
    imageAlt: 'GNSS-guided tractor working a planted field',
    description:
      'We support modern agriculture with positioning, mapping, machine control, and precision farming solutions that help improve field productivity, reduce operational inefficiencies, and support data-driven farm management. Our expertise covers agricultural mapping, GNSS guidance, auto-steering solutions, land levelling support and field personnel training.',
  },
  {
    slug: 'gnss-and-positioning-technologies',
    title: 'GNSS & Positioning Technologies',
    imageAlt: 'GNSS receiver and field controller on a pole over farmland',
    description:
      'Through direct industry experience and OEM partnerships, we advise, supply, and support GNSS and positioning technologies for surveying, construction, agriculture, GIS, monitoring, and infrastructure applications. We help clients select the right technology, deploy it correctly and build user capacity for sustained performance.',
  },
  {
    slug: 'geospatial-consultancy',
    title: 'Geospatial Consultancy',
    imageAlt: 'Consultant briefing a field team over maps and a laptop',
    description:
      'We provide technical advisory and project consulting services for organisations requiring geospatial planning, project scoping, tender documentation, method statements, QA/QC planning, technical evaluation, data strategy, geospatial workflows and implementation support.',
  },
  {
    slug: 'equipment-supply-and-technical-support',
    title: 'Equipment Supply & Technical Support',
    imageAlt: 'Technician setting up a GNSS receiver beside a rugged equipment case',
    description:
      'We support clients beyond procurement by providing equipment selection guidance, supply coordination, installation, configuration, testing, training and after-sales support. Our objective is to ensure that every technology supplied can be used effectively in real project conditions.',
  },
  {
    slug: 'capacity-development-and-training',
    title: 'Capacity Development & Training',
    imageAlt: 'Trainer teaching a GIS session to a class with laptops',
    description:
      'We believe technology only delivers value when people know how to use it. Arkelon Nexus Limited provides practical training, knowledge transfer and hands-on capacity development for survey teams, engineers, GIS personnel, equipment users, farm operators and institutional stakeholders.',
  },
];
