export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  monogram: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  shortDescription: string;
  team: string;
  whatIDid: string[];
  whatILearned: string[];
  tools: string[];
  links?: ExperienceLink[];
}

export interface OtherEntry {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
  featured?: boolean;
  image?: string;
  href?: string;
  external?: boolean;
  ctaLabel: string;
  modalDetails?: {
    team: string;
    role: string;
    highlights: string[];
  };
}

export const SITE = {
  name: 'Tymoteusz Jaskólski',
  handle: 'phanto',
  githubUser: 'phanto17',
  title: 'Junior Gameplay Programmer (Unity / C#)',
  siteTitle: 'Tymoteusz Jaskólski — Junior Gameplay Programmer (Unity / C#)',
  description:
    'Portfolio of Tymoteusz Jaskólski — Junior Gameplay Programmer specializing in Unity 6, C# / .NET, data-driven gameplay systems, and automated testing.',
  location: 'Poznań, Poland',
  education: 'Collegium Da Vinci — Game Development (BSc, 2024–Present)',
  languages: 'Polish (Native C2) · English (Advanced C1)',
  email: 'tmtjsk@gmail.com',
  githubUrl: 'https://github.com/phanto17',
  itchUrl: 'https://phanto-official.itch.io/',
  youtubeUrl: 'https://www.youtube.com/@phanto.official',
  cvPath: '/Tymoteusz_Jaskolski_CV.pdf',
  heroPitch:
    'I build responsive, data-driven gameplay systems in Unity 6 and C# — from deterministic turn-based tactics and survival-horror mysteries to custom .NET engines and VR mechanics. Every playable project ships with automated test suites, clean architecture, and public builds.',
  jamBadge: 'Participant — Official Unity Game Jam 2026 ("Lucky Number")',
  jamProjectHref: '/projects/please-take-a-number/',
  coreSkills: [
    'Unity 6 (URP / WebGL)',
    'C# / .NET 10',
    'Gameplay & AI Systems',
    'ScriptableObjects & JSON',
    'EditMode / PlayMode / xUnit Tests',
    'XR Interaction Toolkit (VR)',
    'Netcode for GameObjects',
    'PHP & FTP Web Engineering',
    'Git / GitHub Actions CI',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'taskscape',
    monogram: 'TS',
    role: 'Intern (Web, Tooling & Product Operations)',
    organization: 'Taskscape Ltd',
    location: 'Remote',
    period: 'Jan 2026 – Present',
    type: 'Internship',
    shortDescription:
      'Developed PHP & WordPress sites (isv.pl, skillsdeck.ai, taskbeat.pl/com), managed FTP servers, reviewed & updated websites, contributed to C#/PHP tools (AzureExplorer, PeerSync, Pagecore), and produced 50+ YouTube videos.',
    team: 'Remote cross-functional engineering & product team (TaskBeat, Azure DevOps, Git & FTP workflows).',
    whatIDid: [
      'Developed and maintained PHP & WordPress websites including isv.pl, skillsdeck.ai, and taskbeat.pl / taskbeat.com.',
      'Managed FTP servers, conducted website reviews, and implemented technical & UI/UX updates across live sites.',
      'Contributed to the development of internal and open-source tools: AzureExplorer (C#), PeerSync (C# Windows peer-to-peer folder sync service), and Pagecore (PHP database-free CMS).',
      'Edited, packaged, and published 50+ YouTube videos and Shorts in DaVinci Resolve.',
      'Planned and estimated engineering & content tasks in TaskBeat and Azure DevOps; authored technical specifications and worked via Git on a remote VM.',
    ],
    whatILearned: [
      'Maintaining production PHP websites, FTP deployments, and cross-project C# / PHP tooling inside a live company stack.',
      'Working reliably inside remote VM environments, structured Git branches, and issue trackers.',
      'Breaking ambiguous requirements into clear technical specifications, UI/UX reviews, and accurate sprint estimates.',
    ],
    tools: ['PHP', 'C#', 'FTP', 'Git', 'Azure DevOps', 'TaskBeat', 'WordPress', 'DaVinci Resolve'],
    links: [
      { label: 'isv.pl', url: 'https://isv.pl' },
      { label: 'skillsdeck.ai', url: 'https://skillsdeck.ai' },
      { label: 'taskbeat.com', url: 'https://taskbeat.com' },
      { label: 'AzureExplorer', url: 'https://github.com/taskscape/AzureExplorer' },
      { label: 'PeerSync', url: 'https://github.com/taskscape/PeerSync' },
      { label: 'Pagecore', url: 'https://github.com/taskscape/Pagecore' },
    ],
  },
  {
    id: 'azs-cdv',
    monogram: 'CS2',
    role: 'Tournament Organising Team',
    organization: 'AZS Collegium Da Vinci',
    location: 'Poznań, Poland',
    period: 'Jun 2026',
    type: 'Academic Counter-Strike 2 Championships',
    shortDescription:
      'On-site preparation and live event operations for the Academic Counter-Strike 2 Championships of Poznań and Wielkopolska.',
    team: 'AZS Collegium Da Vinci student esports organising crew.',
    whatIDid: [
      'Helped prepare tournament infrastructure, player check-in, and match-day schedules on site.',
      'Supported live match operations and player coordination during the Poznań & Wielkopolska championships.',
    ],
    whatILearned: [
      'Keeping competitive gaming events on schedule under real-time pressure.',
      'Clear, calm communication with players, referees, and co-organisers during live broadcasts.',
    ],
    tools: ['Event Logistics', 'Live Operations', 'Team Coordination', 'Counter-Strike 2'],
  },
];

export const OTHER_ITEMS: OtherEntry[] = [
  {
    id: 'eternity-keeper',
    category: 'Tools & Open Source · Featured',
    title: 'Eternity Keeper (v1.2.0)',
    subtitle: 'Pillars of Eternity Save Editor & Character Importer/Exporter',
    period: 'Jul 2026 – Nov 2026',
    description:
      'Took over an abandoned community Java tool (v0.21a) and drove a full reliability overhaul to v1.2.0: 112 commits, 5 releases, 499 downloads, save model refactor, atomic file writes, undo/redo, and save diffing.',
    tags: ['Java', 'Legacy Refactor', 'Serialization', '499 Downloads', '105 Test Files'],
    featured: true,
    image: '/images/eternity-keeper/inventory.png',
    href: '/projects/eternity-keeper/',
    ctaLabel: 'Read Technical Case Study',
  },
  {
    id: 'garden-sim-vr',
    category: 'VR Team Project · Unity 2022.3 LTS',
    title: 'Garden Simulator VR',
    subtitle: 'XR Interaction Toolkit · Economy, Shopkeeper, Growth & Pests',
    period: 'Jun 2026 – Jul 2026',
    description:
      '5-person VR project built with Unity URP and OpenXR. Implemented the ScriptableObject inventory, physical crate/vendor trade loop, multi-stage plant & wild mushroom growth, and pest infestation timer.',
    tags: ['Unity URP', 'OpenXR / XRI 3.0', 'ScriptableObjects', '5-Person Team'],
    href: '/projects/garden-sim-vr/',
    ctaLabel: 'Read More',
  },
  {
    id: 'tag-the-game',
    category: 'Multiplayer Team Project · Unity 6',
    title: 'TagTheGame',
    subtitle: '3D Third-Person Multiplayer "Bomb Tag" (PC)',
    period: 'Oct 2026 – Present',
    description:
      'Developing a 3D multiplayer bomb-tag game in Unity 6 / URP with a 4-person team. Implemented the bomb-fuse & explosion mechanic, host-authoritative Netcode for GameObjects architecture, and Git LFS PR workflow.',
    tags: ['Unity 6 URP', 'Netcode for GameObjects', 'Git LFS / PRs', '4-Person Team'],
    ctaLabel: 'Details',
    modalDetails: {
      team: '4-person student team (Unity 6 / URP, PC).',
      role: 'Unity Developer & Multiplayer Architecture Lead',
      highlights: [
        'Implemented the core bomb-fuse countdown and explosion gameplay mechanic.',
        'Designed the host-authoritative multiplayer architecture using Unity Netcode for GameObjects.',
        'Set up the team repository with Git LFS, protected branch pull-request workflow, and onboarding Git guide.',
      ],
    },
  },
  {
    id: 'animal-shelter',
    category: 'Unreal Engine 5.6 · Team Project',
    title: 'Animal Shelter',
    subtitle: 'Gameplay Mechanics Prototype (Blueprints / C++)',
    period: 'May 2026',
    description:
      'Designed and implemented core gameplay mechanics and interaction logic in Unreal Engine 5.6 (Blueprints / C++), taking the project from initial concept to a working prototype while coordinating Git workflow.',
    tags: ['Unreal Engine 5.6', 'Blueprints', 'C++', 'Git Coordination'],
    ctaLabel: 'Details',
    modalDetails: {
      team: 'University game development team project.',
      role: 'Unreal Engine Gameplay Developer',
      highlights: [
        'Translated design concept into playable gameplay systems using UE 5.6 Blueprints and C++.',
        'Built interactive care/shelter mechanics and verified core loop in a working prototype.',
        'Coordinated team version control and branch integration through Git.',
      ],
    },
  },
  {
    id: 'youtube-phanto',
    category: 'Content & Game Psychology',
    title: 'YouTube Channel "phanto"',
    subtitle: 'Video Essays on the Psychology of Video Games',
    period: 'Jul 2026 – Present',
    description:
      'English-language channel dissecting game feel, narrative design, and player psychology — including a narrative adaptation of a Pillars of Eternity questline — run through a structured Notion pipeline.',
    tags: ['Game Psychology', 'Video Essays', 'DaVinci Resolve', 'Notion Pipeline'],
    href: 'https://www.youtube.com/@phanto.official',
    external: true,
    ctaLabel: 'Open Channel',
  },
];
