import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { useCatalog } from '../data/CatalogContext'
import './Footer.css'

export function Footer() {
  const { categories } = useCatalog()
  const highlights = categories.slice(0, 4)

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{contact.company}</p>
          <p className="site-footer__tagline">{contact.tagline}</p>
        </div>

        <div className="site-footer__cols">
          <div>
            <h3>Explore</h3>
            <Link to="/catalog">Full catalog</Link>
            <Link to="/enquire">Enquire</Link>
            {highlights[0] && (
              <Link to={`/catalog/${highlights[0].slug}`}>{highlights[0].name}</Link>
            )}
            {highlights[1] && (
              <Link to={`/catalog/${highlights[1].slug}`}>{highlights[1].name}</Link>
            )}
          </div>
          <div>
            <h3>Categories</h3>
            {highlights.map((c) => (
              <Link key={c.slug} to={`/catalog/${c.slug}`}>
                {c.shortName}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>{contact.phone}</p>
            <p>{contact.address}</p>
            <p>{contact.hours}</p>
          </div>
        </div>
      </div>
      <div className="site-footer__bar">
        <p>© {new Date().getFullYear()} {contact.company}. All rights reserved.</p>
      </div>
    </footer>
  )
}
