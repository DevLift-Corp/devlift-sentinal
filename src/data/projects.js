// DevLift project showcase data.
//
// These projects currently live in contributor accounts (ESPRITJOKER / Layne237)
// and are being migrated into the DevLift-Corp GitHub organization
// (https://github.com/DevLift-Corp). `repoUrl` keeps the current public source
// until each transfer completes; update it (and `demoUrl`) after the migration.
const projects = [
  {
    id: 'touriscam-ai',
    title: 'TourisCam AI',
    summary:
      'An autonomous multilingual tourism concierge for Cameroon that runs on WhatsApp. It helps travellers find destinations, verified prices, certified guides and emergency information in English, French and Pidgin, and gives MINTOUL anonymous tourism intelligence.',
    stack: ['n8n', 'Supabase', 'Google Gemini', 'WhatsApp Cloud API', 'Python'],
    repoUrl: 'https://github.com/ESPRITJOKER/TourisKam-AI-',
    // No public web demo yet — the assistant is delivered over WhatsApp.
    // Add the DevLift-Corp deployment URL here once it is migrated/live.
    demoUrl: null,
    status: 'In Development',
  },
  {
    id: 'tnet-track',
    title: 'TNET Track',
    summary:
      "A centralized training and alumni management system for THE NET, built with Flutter. It replaces scattered spreadsheets and WhatsApp groups with one role-based app that tracks enrollment, attendance, success rates, certification and an alumni network.",
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Cloud Firestore', 'Cloudinary'],
    repoUrl: 'https://github.com/Layne237/tnet_track',
    demoUrl: 'https://tnet-track.vercel.app',
    status: 'Live',
  },
  {
    id: 'floodsight',
    title: 'FloodSight',
    summary:
      "Radar sees floods that cameras can't. FloodSight maps Douala's rainy-season floods through clouds using NASA–ISRO NISAR radar, with before/after maps, flooded-area stats, recurring hotspots and a bilingual AI assistant.",
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Python', 'Google Gemini'],
    repoUrl: 'https://github.com/ESPRITJOKER/canary_flood',
    demoUrl: 'https://canaryflood-web-k66i.vercel.app/',
    status: 'Live',
  },
];

export default projects;
