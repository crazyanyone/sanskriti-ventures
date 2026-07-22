import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { categories } from '../data/categories'
import './Footer.css'

export function Footer() {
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
            <Link to="/catalog/gourmet-gifting">Gourmet gifting</Link>
            <Link to="/catalog/travel-accessories">Travel & accessories</Link>
          </div>
          <div>
            <h3>Categories</h3>
            {categories.slice(0, 4).map((c) => (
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
