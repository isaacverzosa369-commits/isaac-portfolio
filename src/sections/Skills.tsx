import { projects } from '../data/projects'
import { SkillSticker } from '../components/SkillSticker'
import { skillGroups } from '../data/skills'

const projectSkills = new Set(projects.flatMap(project => project.technologies.flatMap(tech => {
  if (tech === 'Flutter (Dart)') return ['Flutter', 'Dart']
  if (tech === 'CSS3') return ['CSS']
  if (tech === 'Express.js') return ['Express']
  return [tech === 'React.js' ? 'React' : tech]
})))

export function Skills() {
  return <section id="skills" className="skills section-space" aria-labelledby="skills-title">
    <div className="wrap skill-stack">
      <p className="kicker"><span />Tech stack</p>
      <h2 className="stack-heading" id="skills-title">Tools I use.</h2>
      <p className="skill-key">Dots mark tools used in my featured projects.</p>
      {skillGroups.map(({ title, skills }, index) => (
        <div key={title} className="skill-group">
          <div className="skill-label">
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <span>{skills.length} tools</span>
          </div>
          <ul>{skills.map(skill => (
            <li key={skill} data-used={projectSkills.has(skill)}>
              <SkillSticker skill={skill} />
              {projectSkills.has(skill) && <span className="sr-only">Used in featured projects</span>}
            </li>
          ))}</ul>
        </div>
      ))}
    </div>
  </section>
}
