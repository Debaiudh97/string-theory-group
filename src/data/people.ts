// Who is in the group. Source: the "Students" and "Former" lists on the group
// leader's faculty page (jcbose.ac.in). Personal email addresses are not listed here.

export interface Link {
  label: string;
  href: string;
}

export const leader = {
  name: 'Pramod Kumar Shukla',
  title: 'Assistant Professor',
  since: 'At Bose Institute since December 2022',
  email: 'pshukla@jcbose.ac.in',
  interests: 'String cosmology and string phenomenology',
  // Positions held, most recent first.
  career: [
    { years: '2022–', what: 'Assistant Professor, Department of Physical Sciences, Bose Institute, Kolkata' },
    { years: '2022', what: 'Assistant Professor, Department of Physics, University of Allahabad, Prayagraj' },
    { years: '2021–2022', what: 'Visiting Scientist, ICTP, Trieste' },
    { years: '2018–2019', what: 'Visiting Scientist, ICTP, Trieste' },
    { years: '2017–2018', what: 'Postdoc, Institute for Theoretical Physics (IFT) UAM-CSIC, Madrid' },
    { years: '2015–2017', what: 'Postdoc, International Centre for Theoretical Physics (ICTP), Trieste' },
    { years: '2013–2015', what: 'Postdoc, Department of Physics, University of Torino' },
    { years: '2011–2013', what: 'Humboldt Fellow, Max Planck Institute for Physics, Munich' },
    { years: '2011', what: 'PhD, Indian Institute of Technology Roorkee' },
  ],
  links: [
    { label: 'Institute page', href: 'https://jcbose.ac.in/faculty-details/pramod-kumar-shukla' },
    { label: 'INSPIRE', href: 'https://inspirehep.net/authors/1024591' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0001-9187-7702' },
  ] as Link[],
};

export const students = [
  {
    name: 'Swagata Bhattacharyya',
    role: 'PhD student, Institute Fellow',
    since: 'Since July 2025',
    links: [] as Link[],
  },
  {
    name: 'Debaiudh Das',
    role: 'PhD student, UGC Junior Research Fellow',
    since: 'Since July 2025',
    links: [{ label: 'Website', href: 'https://debaiudh97.github.io' }] as Link[],
  },
];

// MSc students and long-term visitors.
export const former = [
  {
    name: 'Manas Kumar Sinha',
    from: 'MSc in Physics, IISER Berhampur',
    work: 'Master thesis: “Study of LVS Inflation”',
    period: 'August 2024 – May 2025',
  },
  {
    name: 'Sayan Biswas',
    from: 'MSc in Physics, University of Calcutta',
    work: 'Project: “On type IIB non-geometric effective potentials with U-dual fluxes”',
    period: 'January – July 2024',
  },
  {
    name: 'Swagata Bera',
    from: 'Integrated MSc in Physics, ISERC, Visva-Bharati University',
    work: 'Master thesis: “Aspects of Fibre inflation in LVS”',
    period: 'September 2023 – May 2024',
  },
];

/** Names marked in author lists on the publications page. */
export const members = [leader.name, 'Pramod Shukla', ...students.map((s) => s.name), ...former.map((f) => f.name)];
