import { useEffect, useState } from 'react'
import { ArrowUp, Clock3, Mail } from 'lucide-react'
import { asset, portfolio, sections } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit',
})

function LocalTime() {
  const [time, setTime] = useState(() => localTime.format())
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format()), 10000)
    return () => window.clearInterval(timer)
  }, [])
  return <span className="footer-time"><Clock3 size={14} aria-hidden="true" />{portfolio.location} · {time}</span>
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <div className="footer-columns">
        <div>
          <a href="#home" className="footer-brand">
            <span className="monogram" aria-hidden="true">{portfolio.monogram}.</span>
            {portfolio.name}
          </a>
          <p>{portfolio.title}</p>
          <LocalTime />
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {sections.map(section => <a key={section} href={'#' + section.toLowerCase()}>{section}</a>)}
        </nav>
        <div>
          <h2>Background</h2>
          <a href="#experience">Experience &amp; education</a>
          <a href="#certificates-title">Certificate gallery</a>
          <a href={asset(portfolio.cv.path)} download>Download CV</a>
        </div>
        <div>
          <h2>Contact</h2>
          {portfolio.contact.filter(link => link.href).map(({ label, href }) =>
            <a key={label} href={href}>
              {label === 'Email' ? <Mail size={15} aria-hidden="true" /> : <BrandIcon name={label.toLowerCase()} size={15} />}
              {label === 'Email' ? href.slice(7) : label}
            </a>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <small>&copy; {portfolio.year} {portfolio.name}</small>
        <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
}
