export type Project = {
  name: string;
  description: string;
  status: 'BUILDING' | 'EXPERIMENT' | 'WRITING' | 'LIVE' | 'ARCHIVED' | 'SHELVED';
  // Add a verified public URL or an established internal route when ready.
  url?: string;
};

export const projects: Project[] = [
  {
    name: 'Over Coffee',
    description: 'A small, thoughtfully curated iPhone app for your coffee break. I’ve written the first two editions, the next two are scheduled for January, and I’m getting the app ready for the App Store.',
    status: 'BUILDING',
    url: 'https://overcoffee.dev/',
  },
  {
    name: 'Didn’t Ship',
    description: 'A wall of confessions for side projects that made $0. A dollar buys yours a place on it. Despite the name, it shipped.',
    status: 'LIVE',
    url: 'https://didntship.lol/',
  },
  {
    name: 'Well Built',
    description: 'An idea taking shape. More when there’s more to say.',
    status: 'BUILDING',
  },
  {
    name: 'A novel, in progress',
    description: 'Fiction exploring consciousness, AI and human survival. One draft at a time.',
    status: 'WRITING',
    url: '/novel/',
  },
  {
    name: 'PulseWatch',
    description: 'External monitoring for scheduled jobs and automations. The hosted service has closed.',
    status: 'ARCHIVED',
    url: '/writing/why-pulsewatch-exists/',
  },
  {
    name: 'AthleteAsk',
    description: 'An experiment to connect UK amateur athletes with people who could help. I’ve taken it off the backlog and don’t expect to return to it.',
    status: 'SHELVED',
  },
];
