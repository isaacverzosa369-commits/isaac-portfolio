import { Video } from 'lucide-react'
import type { Skill } from '../data/skills'
import { BrandIcon } from './BrandIcon'

function SkillLogo({ skill, name }: { skill: Skill; name: string }) {
  if (skill === 'AI video generation') return <Video size={16} aria-hidden="true" />
  if (skill === 'Figma') return <svg width="16" height="16" viewBox="0 0 20 30" aria-hidden="true">
    <path fill="#f24e1e" d="M10 0H5a5 5 0 0 0 0 10h5Z" />
    <path fill="#ff7262" d="M10 0h5a5 5 0 0 1 0 10h-5Z" />
    <path fill="#a259ff" d="M10 10H5a5 5 0 0 0 0 10h5Z" />
    <circle fill="#1abcfe" cx="15" cy="15" r="5" />
    <path fill="#0acf83" d="M10 20H5a5 5 0 1 0 5 5Z" />
  </svg>
  if (skill === 'CapCut') return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 3 3 16v2h18v-2L3 6v2l19 13M3 6h18v2L3 18" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
  </svg>
  if (skill === 'Kimi') return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M2 4h4v7l9-7h6l-10 8 10 9h-6l-9-8v8H2Z" />
    <circle cx="21" cy="3" r="2.3" fill="#528bff" />
  </svg>
  return <BrandIcon name={name} size={16} />
}

export function SkillSticker({ skill }: { skill: Skill }) {
  const name = skill.toLowerCase().replace(/[ .]/g, '')
  return <span className="skill-sticker" data-brand={name}>
    <SkillLogo skill={skill} name={name} />
    <span>{skill}</span>
  </span>
}
