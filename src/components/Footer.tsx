import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { portfolio, sections } from '../data/portfolio'
import { BrandIcon } from './BrandIcon'

const footerIcons: Record<string, string> = { GitHub: 'github', LinkedIn: 'linkedin', Facebook: 'facebook' }
const email = portfolio.contact.find(link => link.label === 'Email' && link.href)
const socials = portfolio.contact.filter(link => link.label !== 'Email' && link.href)

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <div className="footer-columns">
        <div className="footer-identity">
          <a className="footer-brand" href="#home">
            <span className="monogram" aria-hidden="true">{portfolio.monogram}<span>.</span></span>
            <strong>{portfolio.name}</strong>
          </a>
          <p>{portfolio.intro}</p>
          <a className="footer-cta" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <nav aria-labelledby="footer-pages">
          <h2 className="meta" id="footer-pages">Pages</h2>
          <ul>{sections.map(section => <li key={section}><a href={`#${section.toLowerCase()}`}>{section}</a></li>)}</ul>
        </nav>
        {socials.length > 0 && <div>
          <h2 className="meta">Connect</h2>
          <ul>{socials.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>}
        <div className="footer-contact">
          <h2 className="meta">Contact</h2>
          <ul className="footer-details">
            {email && <li><Mail size={15} aria-hidden="true" /><a href={email.href}>{email.href.slice('mailto:'.length)}</a></li>}
            <li><MapPin size={16} aria-hidden="true" /><span>{portfolio.location}</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-closing">
        <p className="footer-name display" aria-hidden="true">{portfolio.name}</p>
        <p className="footer-note hand">Thanks for scrolling!</p>
      </div>
      <div className="footer-bottom">
        <p className="meta">© {portfolio.year} {portfolio.name}</p>
        <div className="footer-actions">
          {[...(email ? [email] : []), ...socials].map(({ label, href }) => {
            const icon = footerIcons[label]
            const Fallback = label === 'Email' ? Mail : ArrowUpRight
            return <a className="footer-icon" key={label} href={href} aria-label={label}>
              {icon ? <BrandIcon name={icon} size={16} /> : <Fallback size={16} aria-hidden="true" />}
            </a>
          })}
          <a className="footer-icon" href="#home" aria-label="Back to top" title="Back to top"><ArrowUp size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </footer>
}
