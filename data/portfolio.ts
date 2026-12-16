export const socials = [
  { label: 'GitHub', href: 'https://github.com/kazelarwen' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kazelarwen' },
  { label: 'Facebook', href: 'https://www.facebook.com/kazelarwen' },
]

export const levels = [
  { title: 'Build' as const, description: 'Front-end development, implementation, and deployment.', groups: [
    { label: 'Front end', items: ['HTML', 'CSS', 'Tailwind CSS', 'React', 'Next.js', 'TypeScript'] },
    { label: 'Development & deployment', items: ['Java', 'PHP', 'MySQL', 'Git', 'GitHub', 'Vercel', 'Godot'] },
  ] },
  { title: 'Design' as const, description: 'Interface design, creative production, and visual communication.', groups: [
    { label: 'Interface', items: ['UI/UX Design', 'Figma', 'Wireframing', 'Prototyping'] },
    { label: 'Production', items: ['Adobe After Effects', 'Adobe Premiere Pro', 'Canva', 'CapCut', 'LibreSprite'] },
  ] },
  { title: 'Organize' as const, description: 'Leadership, collaboration, and operations.', groups: [
    { label: 'Practice', items: ['Team coordination', 'Project management', 'Operations management', 'Documentation', 'Budget and expense tracking'] },
    { label: 'Tools', items: ['Notion', 'ClickUp', 'Microsoft Excel', 'Google Workspace', 'Meta Business Suite'] },
  ] },
]

export const experience = [
  { organization: 'Bitskwela', role: 'UI/UX Designer Intern', dates: 'June 2026 – August 2026', description: 'Contributed to improving BitDev’s website interface and evaluating its communication strategy through user experience research.' },
  { organization: 'Bitget', role: 'Bitget Builder Intern', dates: 'August 2026 – September 2026', description: 'Co-hosted an educational session focused on applying design principles to digital and Web3 experiences and supported community engagement.' },
  { organization: 'WebX', role: 'Co-Founder & UI/UX Designer', dates: 'June 2026 – Present', description: 'Co-founded a web creation business.' },
  { organization: 'Studio Nomads', role: 'Co-Founder, Operations Manager & Finance', dates: 'November 2025 – Present', description: 'Oversaw internal workflows, project budgets, and team coordination.' },
  { organization: 'RainbowLabs Creative Studio', role: 'Motion Graphics Editor & Video Editor', dates: 'June 2025 – Present', description: 'Produced motion graphics, brand campaign content, recap videos, and other visual materials.' },
  { organization: 'Base Philippines', role: 'Cavite Lead', dates: 'August 2025 – Present', description: 'Coordinated regional contributors, maintained activity trackers, and supported community engagement.' },
]

type Quest = {
  name: string
  role: string
  description: string
  problem: string
  contribution: string
  result: string
  tools: string[]
  cardTools?: string[]
  technology?: string
  image: string
  alt: string
  event?: string
  award?: string
  links: { label: string; href: string }[]
}

export const quests: Quest[] = [
  {
    name: 'Greenlight',
    role: '2D Pixel Artist & UI Designer',
    description: 'An endless arcade game inspired by Philippine roads, featuring Filipino environments and pixel-art assets.',
    problem: 'The visual design needed to evoke Philippine roads and keep the character, pickups, and health display easy to recognize during play.',
    contribution: 'Designed pixel-art assets, including the main female character, water bottle, and health bar, and contributed to the game’s interface and visual consistency.',
    result: 'An endless arcade game where players dodge vehicles, collect items, and aim for high scores.',
    tools: ['LibreSprite', 'Figma', 'Godot Engine'],
    technology: 'Godot and GDScript',
    image: '/images/greenlight.png',
    alt: 'Greenlight gameplay screenshot from its official itch.io listing',
    event: 'Game Jam Los Baños 2026',
    links: [{ label: 'View Game', href: 'https://kxss0-0.itch.io/green-light' }],
  },
  {
    name: 'AgentMesh',
    role: 'UI/UX Designer',
    description: 'An API marketplace that enables autonomous AI agents to discover, pay for, and access APIs.',
    problem: 'Manual authentication, API keys, and subscription pricing create barriers for autonomous AI agents that need API access.',
    contribution: 'Designed the website prototype and created the project’s pitch deck.',
    result: 'A permissionless, machine-native API marketplace on the Morph Hoodi Testnet for agents to discover, pay for, and access APIs.',
    tools: ['Figma'],
    image: '/images/agentmesh-preview.png',
    alt: 'AgentMesh homepage with a dark green design',
    event: 'Morph Build In! Hackathon 2026',
    award: 'Community Engagement Award',
    links: [
      { label: 'Website', href: 'https://x402agentmesh.vercel.app' },
      { label: 'Prototype', href: 'https://www.figma.com/design/5kqt2ErTdCiJr4OxtRA3tO/AgentMesh?node-id=0-1&t=klvp3v6PucoEZtmW-1' },
    ],
  },
  {
    name: 'TanawPH',
    role: 'UI/UX Designer & Front-end Developer',
    description: 'A civic information platform designed to make government information and media literacy resources more accessible.',
    problem: 'Information on Philippine government officials, candidates, and party-lists is scattered across sources, making it harder to find and understand.',
    contribution: 'Co-designed low- and high-fidelity prototypes and helped develop and deploy a responsive website.',
    result: 'A civic information platform designed to make government information and media and information literacy resources more accessible.',
    tools: ['Figma', 'Next.js'],
    image: '/images/tanawph-preview.png',
    alt: 'TanawPH civic information homepage',
    links: [
      { label: 'Website', href: 'https://tanawph.vercel.app' },
      { label: 'Prototype', href: 'https://www.figma.com/design/KFojCpwU5i6cZcT8mg3Q78/TanawPH?node-id=3-6753&t=HEnBLm14uaNG62u2-1' },
    ],
  },
  {
    name: 'NameThat',
    role: 'UI/UX Designer & Front-end Contributor',
    description: 'A community-powered onchain platform for discovering names and helping emerging brands gain visibility.',
    problem: 'Finding a distinctive name takes time, and emerging brands can struggle to gain visibility.',
    contribution: 'Contributed to the interface and content strategy, built selected front-end components, and delivered the final pitch. This was my first Web3 web application design.',
    result: 'A community-powered onchain naming and discovery platform.',
    tools: ['Figma', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    cardTools: ['Figma', 'Next.js'],
    image: '/images/namethat-preview.png',
    alt: 'NameThat platform showing community submissions',
    event: 'Base APAC 2025',
    award: 'Best Pivot Award',
    links: [
      { label: 'Prototype', href: 'https://www.figma.com/design/i4Rm8ObGe9DyJ3vPwWdYoS/NameThat?node-id=280-255&t=3wehiN6456bdl39u-1' },
      { label: 'Devfolio', href: 'https://devfolio.co/projects/namethat-cebc' },
    ],
  },
]
