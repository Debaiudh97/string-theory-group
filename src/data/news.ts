// Group news, newest first. Source: the "Group News" list on the group leader's
// faculty page (jcbose.ac.in). `date` is the first day, used for ordering and for
// deciding whether an item is still to come; `when` is what is printed.

export interface NewsItem {
  date: string; // YYYY-MM-DD
  end?: string; // last day, when known
  when: string;
  title: string;
  where: string;
  who: string[];
  kind: 'Talk' | 'Workshop' | 'School' | 'Poster';
  url?: string;
}

export const news: NewsItem[] = [
  {
    date: '2026-12-14',
    end: '2026-12-18',
    when: '14–18 December 2026',
    title: 'The Dark Side of the Universe 2026 (DSU2026)',
    where: 'ICTP event at Chulalongkorn University, Bangkok',
    who: ['Swagata Bhattacharyya'],
    kind: 'Talk',
    url: 'https://indico.global/event/16194/',
  },
  {
    date: '2026-12-07',
    end: '2026-12-12',
    when: '7–12 December 2026',
    title: 'Bangkok School on Cosmology',
    where: 'ICTP event at Chulalongkorn University, Bangkok',
    who: ['Swagata Bhattacharyya'],
    kind: 'Talk',
    url: 'https://indico.ictp.it/event/11129',
  },
  {
    date: '2026-11-09',
    when: 'November 2026',
    title: 'Worldsheet String Theory and String Field Theory',
    where: 'ICTS, Bengaluru',
    who: ['Swagata Bhattacharyya', 'Debaiudh Das'],
    kind: 'School',
  },
  {
    date: '2026-07-13',
    end: '2026-07-24',
    when: '13–24 July 2026',
    title: 'Summer School on Gravitational Wave Astronomy',
    where: 'ICTS, Bengaluru',
    who: ['Swagata Bhattacharyya', 'Debaiudh Das'],
    kind: 'School',
  },
  {
    date: '2026-07-06',
    end: '2026-07-10',
    when: '6–10 July 2026',
    title: 'Advanced School on Mathematical Methods for Physics',
    where: 'IMSc, Chennai',
    who: ['Debaiudh Das'],
    kind: 'School',
  },
  {
    date: '2026-06-22',
    end: '2026-07-04',
    when: '22 June – 4 July 2026',
    title: 'ST4: Students Talks on Trending Topics in Theory',
    where: 'Chennai Mathematical Institute',
    who: ['Debaiudh Das'],
    kind: 'School',
  },
  {
    date: '2026-01-26',
    end: '2026-01-31',
    when: '26–31 January 2026',
    title: 'Recent Progress in Computational String Geometry',
    where: 'BIRS workshop at Chennai Mathematical Institute',
    who: ['Swagata Bhattacharyya', 'Debaiudh Das'],
    kind: 'Workshop',
  },
  {
    date: '2025-11-25',
    end: '2025-11-27',
    when: '25–27 November 2025',
    title: 'BIAS 2025 poster presentation',
    where: 'Bose Institute, Kolkata',
    who: ['Debaiudh Das'],
    kind: 'Poster',
  },
  {
    date: '2025-08-18',
    end: '2025-08-22',
    when: '18–22 August 2025',
    title: 'Introductory School on Conformal Field Theory',
    where: 'IACS, Kolkata',
    who: ['Debaiudh Das'],
    kind: 'School',
  },
];

/** What each person did at the event, as a short phrase. */
export function verb(item: NewsItem): string {
  if (item.kind === 'Talk') return 'contributed talk by';
  if (item.kind === 'Poster') return 'presented by';
  return 'attended by';
}
