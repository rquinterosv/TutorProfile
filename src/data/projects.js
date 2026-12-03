// Selected Work outside Czech Group. Names are proper nouns; descriptions and
// category labels are translated under home.portfolio.projects.<id> /
// home.portfolio.categories.<category>. Czech Group work lives in
// czechgroup-projects.json (bilingual fields read by i18n.language).

// IT consulting. BikeSPEZL has no public link: it's a client's internal configurator.
export const featuredProject = {
  id: 'bikespezl',
  title: 'BikeSPEZL',
  category: 'cloud',
  stack: ['AWS', 'EC2', 'Rhino.Compute', 'Grasshopper'],
};

export const consultingProjects = [
  { id: 'cayman', title: 'Cayman Travel', link: 'https://caymantravel.eu/', domain: 'caymantravel.eu', category: 'travel', stack: ['WordPress', 'FareHarbor'] },
];

// `internal: true` links inside this site (react-router) instead of opening a new tab.
export const freelanceProjects = [
  {
    id: 'michela_balmas',
    title: 'Michela Balmas',
    link: 'https://michelabalmas.vercel.app/',
    domain: 'michelabalmas.vercel.app',
    category: 'health',
    stack: ['React + TypeScript', 'Node/Express', 'Firebase', 'Vercel'],
  },
  {
    id: 'music',
    title: 'Rafael Quinteros — Music',
    link: '/music',
    internal: true,
    category: 'music',
    stack: ['React', 'Instagram feed', 'Resend', 'Vercel Functions'],
  },
  { id: 'grimefighters', title: 'Grime Fighters', link: 'https://grimefighters.ca/', domain: 'grimefighters.ca', category: 'services', stack: ['HTML/CSS', 'JavaScript'] },
];
