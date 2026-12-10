import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useInView } from 'motion/react'
import { Reveal, SectionHeading } from '../components/Editorial'
import { SkillSticker } from '../components/SkillSticker'
import { marqueeSkills, skillGroups } from '../data/skills'

export function Skills() {
  const [paused, setPaused] = useState(false)
  const marquee = useRef<HTMLDivElement>(null)
  const visible = useInView(marquee)
  return <section id="skills" className="skills section-space" aria-labelledby="skills-title">
    <div className="wrap">
      <SectionHeading id="skills-title" label="03 — Skills" title="MY TOOLKIT." />
      <div className="skill-grid">
        {skillGroups.map(({ title, skills }, index) => <Reveal key={title} className="skill-group" delay={(index % 3) * 0.06}>
          <h3 className="hand">{title}</h3>
          <ul>{skills.map(skill => <li key={skill}><SkillSticker skill={skill} /></li>)}</ul>
        </Reveal>)}
      </div>
    </div>
    <div ref={marquee} className="marquee" data-running={visible && !paused}>
      {['secondary', 'primary'].map(ribbon => (
        <div className={`marquee-ribbon marquee-ribbon--${ribbon}`} key={ribbon} aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map(copy => <div className="marquee-copy display" key={copy}>
              {[...marqueeSkills, ...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                <span key={`${skill}-${index}`}>{skill}<span className="marquee-star">✦</span></span>
              ))}
            </div>)}
          </div>
        </div>
      ))}
      <button type="button" className="marquee-control" aria-label={paused ? 'Play skills marquee' : 'Pause skills marquee'}
        onClick={() => setPaused(!paused)}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>
    </div>
  </section>
}
