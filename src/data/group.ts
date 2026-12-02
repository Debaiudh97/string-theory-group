// The group's name, address and the short texts used across the site.
// Sources: the group leader's faculty page on jcbose.ac.in and the group's papers.

export const group = {
  name: 'String Theory Group',
  department: 'Department of Physical Sciences',
  institute: 'Bose Institute',
  city: 'Kolkata',
  instituteUrl: 'https://jcbose.ac.in',
  departmentUrl: 'https://jcbose.ac.in/physical-sciences',
  facultyPage: 'https://jcbose.ac.in/faculty-details/pramod-kumar-shukla',
  inspire: 'https://inspirehep.net/authors/1024591',

  // One line, used in search results and link previews.
  description:
    'The String Theory Group at the Department of Physical Sciences, Bose Institute, Kolkata: string cosmology and string phenomenology.',

  // Under the name on the opening page.
  tagline: 'String cosmology and string phenomenology at Bose Institute, Kolkata.',

  // The paragraph that follows the opening figure.
  statement: [
    'We study how the four-dimensional world could come out of string theory. The extra six dimensions are curled up into a Calabi-Yau space, and the shape of that space decides the particles, forces and cosmic history seen in four dimensions.',
    'String cosmology and string phenomenology have mostly been developed apart: one needs the global properties of the compact space, the other the local details of the visible sector. Our aim is to bring the two into a single framework, using type IIB compactifications in the LARGE Volume Scenario.',
  ],

  contact: {
    person: 'Dr. Pramod Kumar Shukla',
    email: 'pshukla@jcbose.ac.in',
    address: [
      'Department of Physical Sciences',
      'Bose Institute, Unified Academic Campus',
      'EN-80, Sector V, Bidhan Nagar',
      'Kolkata 700 091, India',
    ],
    map: 'https://www.openstreetmap.org/search?query=Bose%20Institute%20Unified%20Academic%20Campus%20Kolkata',
  },

  maintainer: { name: 'Debaiudh Das', url: 'https://debaiudh97.github.io' },

  nav: [
    { label: 'Research', path: '/research/' },
    { label: 'People', path: '/people/' },
    { label: 'Publications', path: '/publications/' },
    { label: 'News', path: '/news/' },
    { label: 'Contact', path: '/contact/' },
  ],
};
