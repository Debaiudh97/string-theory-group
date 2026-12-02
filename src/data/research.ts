// Research themes. The list of topics follows the group leader's faculty page;
// each description is written from the group's papers, which are linked by arXiv number.

export interface Theme {
  id: string;
  title: string;
  text: string;
  papers: string[]; // arXiv numbers, present in publications.bib
}

export const themes: Theme[] = [
  {
    id: 'moduli',
    title: 'Flux compactifications and moduli stabilisation',
    text: 'Compactifying type IIB string theory on a Calabi-Yau orientifold leaves behind massless scalar fields, the moduli, which describe the size and shape of the hidden dimensions. Unless they are given a potential, nothing fixes the constants of the four-dimensional theory. We study how background fluxes and corrections to the effective action stabilise them, mainly in the LARGE Volume Scenario (LVS) and in its perturbative version, where the volume is fixed without non-perturbative effects.',
    papers: ['2505.01246', '2606.10850'],
  },
  {
    id: 'inflation',
    title: 'Inflation from string moduli',
    text: 'Once the moduli are stabilised, the flattest remaining direction can drive cosmic inflation. Much of our recent work is on fibre inflation, where the inflaton is a modulus of a fibred Calabi-Yau, and on its “assisted” variant with several such fields. We build these models inside explicit compactifications and test how they hold up against higher-order corrections.',
    papers: ['2608.10082', '2604.19250', '2506.22630', '2406.01694', '2405.06738', '2309.11697'],
  },
  {
    id: 'de-sitter',
    title: 'de Sitter vacua and the Swampland',
    text: 'Whether string theory admits stable or long-lived vacua with positive energy, as the observed accelerating universe suggests, is an open question, sharpened by the Swampland conjectures. We look for such vacua in concrete flux models and work out where they cannot exist.',
    papers: ['2402.13899', '2303.16689'],
  },
  {
    id: 'non-geometric',
    title: 'Non-geometric fluxes and dualities',
    text: 'Demanding that the four-dimensional theory respect the T-, S- and U-dualities of string theory forces new, “non-geometric” fluxes into the superpotential. We derive compact formulations of the resulting scalar potentials, which otherwise run to many thousands of terms, and scan the vacua they allow.',
    papers: ['2410.22444', '2407.19260', '2407.15822', '2309.08664', '2308.15529'],
  },
  {
    id: 'geometry',
    title: 'Calabi-Yau orientifolds and global model building',
    text: 'A model is only as good as the compact space it lives on. We classify Calabi-Yau threefolds and their orientifolds by the properties that matter for cosmology, such as fibration structures and the divisors that support corrections, working through large databases of geometries with PALP, SAGE, cohomCalg and CYTools, and with machine-learning methods.',
    papers: ['2604.28189', '2608.10082', '2606.10850'],
  },
];
