/**
 * SKILLS — grouped. Add/remove items freely; groups render in this order.
 */
export const skills: { category: string; icon: string; items: string[] }[] = [
  {
    category: 'AI Engineering',
    icon: 'sparkles',
    items: ['Claude API', 'OpenAI API (text & images)', 'Multi-agent workflows', 'Claude Code', 'Cursor', 'OpenAI Codex', 'Workflow automation', 'Custom productivity tooling'],
  },
  {
    category: 'Languages',
    icon: 'code',
    items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'Java', 'SQL'],
  },
  {
    category: 'Game & Simulation',
    icon: 'cube',
    items: ['Unity 3D', 'Gameplay systems', 'Animation systems', 'Combat simulations', 'AI behaviours'],
  },
  {
    category: 'Frontend',
    icon: 'layout',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Zustand', 'PWAs'],
  },
  {
    category: 'Backend & Data',
    icon: 'server',
    items: ['Node.js', 'Fastify', 'FastAPI', 'Socket.IO', 'Prisma', 'SQLAlchemy', 'PostgreSQL', 'Redis (Upstash)', 'REST APIs'],
  },
  {
    category: 'Computer Vision & ML',
    icon: 'eye',
    items: ['OpenCV', 'Pose estimation', 'Stable Diffusion', 'AI-assisted workflows'],
  },
  {
    category: 'Tools',
    icon: 'tool',
    items: ['Git', 'Vercel', 'GitHub Actions', 'ffmpeg', 'LinkedIn API', 'Photoshop', 'Adobe Firefly', 'Clipchamp', 'InShot'],
  },
];
