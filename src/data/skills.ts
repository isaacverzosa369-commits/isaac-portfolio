export const skillGroups = [
  { title: 'Frontend', skills: ['HTML5', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { title: 'Mobile', skills: ['Flutter', 'Dart', 'Capacitor', 'Android Studio'] },
  { title: 'Backend', skills: ['Node.js', 'Express', 'discord.js', 'PHP', 'Python'] },
  { title: 'Data & cloud', skills: ['PostgreSQL', 'MySQL', 'Firebase', 'Vercel'] },
  { title: 'AI & LLM', skills: ['Claude', 'Gemini', 'OpenAI', 'DeepSeek', 'Kimi', 'Grok'] },
  { title: 'Tooling', skills: ['Git', 'GitHub', 'GitHub Actions', 'Figma', 'VS Code'] },
  { title: 'Video', skills: ['CapCut', 'AI video generation', 'YouTube', 'TikTok'] },
] as const

export type Skill = typeof skillGroups[number]["skills"][number]

export const marqueeSkills = ['React', 'Flutter', 'Firebase', 'JavaScript', 'Tailwind CSS', 'Dart', 'TypeScript']
