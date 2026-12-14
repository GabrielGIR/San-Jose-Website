import { Translation } from './es';

/** Textos en inglés: mismas claves y mismo orden que es.ts. */
export const en: Translation = {
  meta: {
    title: 'Servicios Industriales San José | Industrial Services',
    description:
      'Engineering, electrical installations, switchboard design and assembly, measurement and testing, specialized staffing and training for industry and mining in northern Argentina.',
  },

  skipLink: 'Skip to content',

  header: {
    home: 'Servicios Industriales San José, home',
    nav: 'Main',
    links: ['HOME', 'SERVICES', 'ABOUT US', 'PROJECTS'],
    contact: 'CONTACT',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    darkMode: 'Dark mode',
  },

  hero: {
    titleMain: 'Industrial Services',
    subtitle: 'Over 10 years delivering industrial services and solutions',
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'View services',
    play: 'Play video',
    pause: 'Pause video',
    showVideo: (n: number) => `Show video ${n}`,
    years: ['years of', 'experience'],
    live: '24/7 support',
    liveDetail: 'Electrical emergencies',
  },

  detail: {
    close: 'Close',
    open: 'View details',
    whatsapp: 'Ask on WhatsApp',
    whatsappMessage: (topic: string) => `Hello, I'd like to ask about: ${topic}.`,
    gallery: 'Project photos',
    photo: (title: string, n: number) => `${title}: photo ${n}`,
  },

  services: {
    title: 'Industrial Services Specialists',
    items: [
      {
        title: 'Engineering',
        text: 'Engineering analysis and design, machine automation, control system re-engineering and electrical and instrumentation surveys.',
        alt: 'Safety helmet and engineering drawings on a work table',
        items: [
          {
            title: 'Engineering analysis and design',
            text: 'Tailor-made solutions for your industrial projects. Our engineers analyze your needs in detail and develop designs that maximize efficiency and ensure the safety of your facilities, to the highest quality standards. We also prepare industrial procedures and documentation.',
          },
          {
            title: 'Machine automation',
            text: 'We design and implement control systems for industrial machines, achieving faster, more accurate and more profitable operations while reducing operating costs and increasing reliability.',
          },
          {
            title: 'Control system re-engineering',
            text: 'We optimize and upgrade your control systems with the latest technologies to improve performance, reduce downtime and adapt them to the needs of your industry.',
          },
          {
            title: 'Electrical and instrumentation surveys',
            text: 'We survey your facilities with state-of-the-art technology to give you accurate, up-to-date information, identify improvement opportunities and keep your systems running safely and efficiently.',
          },
        ],
      },
      {
        title: 'Electrical Installations',
        text: 'Installation of communication antennas and towers, solar panels and communication equipment connections.',
        alt: 'Technician installing solar panels on an industrial roof',
        items: [
          {
            title: 'Communication antenna installation and wiring',
            text: 'Precise, safe installation of communication antennas for stable and efficient connectivity, carried out by a technical team trained to the highest quality standards.',
          },
          {
            title: 'Communication tower installation',
            text: 'End-to-end solutions from planning to execution: robust, reliable structures designed to withstand the harshest conditions while optimizing coverage and performance.',
          },
          {
            title: 'Solar panel installation',
            text: 'Efficient solar systems that reduce energy costs and promote a cleaner future.',
          },
          {
            title: 'Communication equipment connections',
            text: 'Wiring and commissioning of communication equipment, fully integrated with your existing systems for maximum durability.',
          },
        ],
      },
      {
        title: 'Switchboard Design and Assembly',
        text: 'Control and instrumentation, distribution, power, protection and metering, and transfer switchboards, built to order.',
        alt: 'Technicians assembling electrical switchboards',
        items: [
          {
            title: 'Control and instrumentation switchboards',
            text: 'Custom switchboards for the control and monitoring of industrial processes, bringing precision and efficiency to your operations.',
          },
          {
            title: 'Distribution switchboards',
            text: 'Reliable, safe power distribution with switchboards designed to current regulations and adapted to your needs.',
          },
          {
            title: 'Power control switchboards',
            text: 'Specialized switchboards for controlling and regulating high-power systems, robust and efficient for demanding industrial environments.',
          },
          {
            title: 'Protection and metering switchboards',
            text: 'They protect your electrical installations and ensure accurate measurements, minimizing risks and optimizing performance.',
          },
          {
            title: 'Transfer switchboards',
            text: 'Automatic and manual transfer switchboards that keep operations running during power supply interruptions.',
          },
        ],
      },
      {
        title: 'Measurement and Testing',
        text: 'Installation of measuring instruments and data acquisition, insulation testing, grounding measurement and calibration.',
        alt: 'Technician testing an electrical panel with a multimeter',
        items: [
          {
            title: 'Voltage and current measuring instruments',
            text: 'We install precise equipment to measure essential electrical parameters and monitor your systems reliably.',
          },
          {
            title: 'Command and data acquisition equipment',
            text: 'We integrate solutions to acquire and manage real-time data for effective, automated control of your processes.',
          },
          {
            title: 'Insulation resistance testing',
            text: 'We assess the condition of electrical insulation to detect potential faults and ensure operational safety.',
          },
          {
            title: 'Grounding measurement',
            text: 'We verify the effectiveness of grounding systems, ensuring regulatory compliance and the protection of equipment and people.',
          },
          {
            title: 'Instrument calibration',
            text: 'High-precision calibration so your instruments operate accurately to the most demanding standards.',
          },
        ],
      },
      {
        title: 'Specialized Staffing',
        text: 'Qualified technicians and engineers for specific tasks or to support short- and long-term projects.',
        alt: 'Team of industrial technicians wearing personal protective equipment',
        intro: [
          'We offer comprehensive specialized staffing for industrial projects. Our team is made up of highly trained technicians and engineers, selected to meet the highest quality and safety standards.',
          'We provide staff for specific tasks or to support short- and long-term projects, with efficient performance adapted to your company’s needs.',
        ],
        lists: [
          {
            title: 'Available roles',
            items: [
              'Electrician',
              'Instrument technician',
              'Mechanic',
              'Lubrication technician',
              'Welder',
              'Pipefitter',
              'Fitter',
              'Scaffolder',
              'Signalman / rigger',
              'Painter',
              'Grinder (semi-skilled)',
              'Equipment operator',
              'Helper',
              'Tool crib attendant',
              'H&S technician',
              'Supervisor',
              'Technical office staff',
              'Quality staff',
            ],
          },
        ],
      },
      {
        title: 'Training',
        text: 'Our Industrial Training Center (C.C.I.S.J) trains work teams online, at our facilities or at your plant.',
        alt: 'Instructor explaining a PLC control panel in the training room',
        intro: [
          'We run our own Industrial Training Center (C.C.I.S.J), with programs designed to strengthen the technical and professional skills of workers and institutions. Our instructors are experts in their fields, and every course combines theory and practice applied to the real needs of the industry.',
          'At the end of each course we award a certificate of participation and a transcript reflecting the student’s performance, validating the knowledge acquired.',
        ],
        items: [
          { title: 'Online', text: 'Learn from anywhere through virtual platforms.' },
          { title: 'In person', text: 'At our facilities, equipped for hands-on training.' },
          { title: 'On site', text: 'Right at your facilities, tailored to your work environment.' },
        ],
        lists: [
          {
            title: 'Some of our courses',
            items: [
              'Industrial instrumentation',
              'Instrumentation for lithium mining',
              'PLC programming',
              'Industrial electricity',
              'Health and safety',
            ],
          },
        ],
      },
    ],
  },

  trusted: {
    label: 'Companies that trust us',
    pause: 'Pause scrolling',
    resume: 'Resume scrolling',
  },

  about: {
    title: 'About',
    intro:
      'We are a company from northern Argentina with a long track record backing our commitment to industry. We deliver reliable industrial services and solutions adapted to each client’s needs, combining experience, professionalism and a focus on continuous improvement.',
    commitment: 'With firm roots in our community, we keep growing as a benchmark in the industrial sector.',
    specialties: [
      'Engineering and automation',
      'Electrical installations',
      'Switchboard design and assembly',
      'Measurement and testing',
      'Specialized staffing',
      'Training (C.C.I.S.J)',
    ],
    imageAlt: 'Servicios San José technicians assembling an electrical switchboard in the workshop',
    quality: 'Quality and reliability',
    qualityDetail: 'Industrial safety standards',
    years: ['years serving', 'the industry'],
  },

  cases: {
    title: 'Projects that',
    titleAccent: 'speak for us',
    intro:
      'We support companies across industries, from large mining and cement operations to growing businesses: the size of the industry never limits our commitment or our responsiveness.',
    stats: [
      { value: '6', label: 'underground mine substations upgraded' },
      { value: '5 km', label: 'of grounding cable laid' },
      { value: '600+ h', label: 'of technical staff provided every month' },
    ],
    industryLabel: 'Industry',
    durationLabel: 'Duration',
    open: 'View project',
    items: [
      {
        title: 'Underground mine substation upgrade',
        industry: 'Metal mining',
        duration: '4 months',
        summary:
          'Upgrade and standardization of six underground electrical substations, combining civil, electrical and industrial safety work.',
        description: [
          'We upgraded and standardized six electrical substations inside an underground mine, in a comprehensive project combining civil, electrical and industrial safety work.',
          'We built raised floors in the transformer rooms to keep the equipment stable, installed metal gates for access control, and fitted floodlights and emergency lighting to meet safety regulations.',
          'We also laid cable trays for orderly, safe routing and installed new medium-voltage switchgear connected to the existing transformers. All of it in a highly demanding operating environment, delivering reliable electrical infrastructure aligned with mining industry standards.',
        ],
        alt: 'Yellow metal gate of an underground mine substation with high-voltage warning signs',
      },
      {
        title: 'Bare grounding cable installation',
        industry: 'Metal mining',
        duration: '1 month',
        summary:
          '5 km of bare cable laid underground to optimize the grounding system and protect people and equipment.',
        description: [
          'We successfully laid 5 kilometers of bare cable inside an underground mine to optimize the grounding system and protect people and equipment from electrical discharges.',
          'The project meant overcoming the challenges of a working mine, such as coordinating with multiple work areas and strict risk management. With a highly qualified team and careful planning, the work was completed safely and efficiently.',
        ],
        alt: 'Technician in a harness laying cable in a mine tunnel next to a copper cable reel',
      },
      {
        title: 'Ground rod installation and grounding measurement',
        industry: 'Metal mining',
        duration: '1 month',
        summary:
          'Installation of dozens of ground rods and measurement of the grounding system, with a technical report delivered to the client.',
        description: [
          'We installed dozens of ground rods and measured the grounding system, strengthening electrical safety in a highly demanding operating environment.',
          'The work included placing ground rods at strategic points, drilling the wells with our own staff and installing electrodes, conductive backfill, bolts and meshes. We then took the final measurements with certified equipment and delivered a detailed technical report, following strict safety protocols and coordinating with production areas.',
        ],
        alt: 'Technician installing a ground rod inspection box on a mine floor',
      },
      {
        title: 'Power switchboard upgrade',
        industry: 'Agribusiness',
        duration: '4 days',
        summary:
          'Upgrade of the motor power switchboard at a legume processing plant, completed in just four days.',
        description: [
          'We upgraded the motor power switchboard at an agribusiness plant that processes legumes: full cleaning, rearranged wiring and replacement of damaged components that compromised the system’s reliability.',
          'We also megger-tested the motors to check their condition and repaired the faulty units, keeping the plant running. We delivered a detailed report with the scope of work and preventive maintenance recommendations. In just four days, the plant regained the safety and efficiency of its electrical system.',
        ],
        alt: 'Technician wearing a helmet working on an open power switchboard',
      },
      {
        title: 'Instrumentation training for lithium mining',
        industry: 'Lithium mining',
        duration: '6 weeks',
        summary:
          'Online course on the lithium carbonate process, its equipment and the instrumentation that controls it, with live practice.',
        description: [
          'We taught the online course "Instrumentation Applied to Lithium Mining", a technical program for industry professionals and the general public.',
          'It covered the production of lithium carbonate in evaporation ponds, the equipment involved and the instruments needed to control and automate the process. We also taught the fundamentals of industrial instrumentation, with live practice on real equipment and calibrators. Participants received a certificate of participation and a transcript with their practical work and final assessment.',
        ],
        alt: 'Screenshots of the online course on instrumentation applied to lithium mining',
      },
      {
        title: 'Specialized staffing',
        industry: 'Cement',
        duration: 'Six-month contracts',
        summary:
          'Over 600 hours a month of electricians and mechanics for maintenance at a well-known cement plant.',
        description: [
          'We continuously provide specialized technical staff to a well-known cement company.',
          'We currently supply more than 300 hours a month of semi-skilled electricians and more than 300 hours a month of mechanics, who carry out preventive and corrective maintenance across the plant under strict safety and quality protocols. With operational flexibility and professionalism, we help keep one of the country’s most demanding industries running efficiently.',
        ],
        alt: 'Team of Servicios San José technicians in safety gear next to a company pickup truck',
      },
    ],
  },

  whatsapp: {
    label: 'Chat with us on WhatsApp',
    message: 'Hello, I would like to ask about your services.',
  },

  footer: {
    logoAlt: 'Servicios Industriales San José',
    brandText: 'Industrial services and solutions for mining and industry in northern Argentina.',
    live: '24/7 support',
    navTitle: 'Navigation',
    navLabel: 'Sections',
    navLinks: ['Home', 'Services', 'About us', 'Projects'],
    servicesTitle: 'Services',
    services: [
      'Engineering',
      'Electrical installations',
      'Switchboards',
      'Measurement and testing',
      'Specialized staffing',
      'Training',
    ],
    contactTitle: 'Contact',
    whatsapp: 'WhatsApp',
    rights: (year: number) => `© ${year} Servicios Industriales San José. All rights reserved.`,
    backToTop: 'Back to top ↑',
  },
};
