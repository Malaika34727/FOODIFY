import { Camera, Mail, MapPin, Phone, UsersRound } from 'lucide-react'

function Footer({ restaurantName, links }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <a className="brand" href="#home">
              <span className="brand__mark">✦</span>
              <span>{restaurantName}</span>
            </a>
            <p>
              Thoughtful food, gracious hospitality, and a place at the table for everyone.
            </p>
            <div className="footer__socials">
              <a href="https://www.instagram.com/" aria-label="Instagram"><Camera size={15} /></a>
              <a href="https://www.facebook.com/" aria-label="Facebook"><UsersRound size={15} /></a>
            </div>
          </div>
          <div>
            <h3 className="footer__title">Explore</h3>
            <ul className="footer__links">
              {links.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__title">Opening hours</h3>
            <ul className="footer__links">
              <li><span>Monday – Friday</span></li>
              <li><span>12:00 pm – 11:00 pm</span></li>
              <li><span>Saturday – Sunday</span></li>
              <li><span>10:00 am – 11:30 pm</span></li>
            </ul>
          </div>
          <div className="footer__contact-column">
            <h3 className="footer__title">Find us</h3>
            <ul className="footer__contact">
              <li><MapPin size={13} /> 24 Garden Avenue, Lahore, Pakistan</li>
              <li><Phone size={13} /> +92 300 123 4567</li>
              <li><Mail size={13} /> hello@foodify.example</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {restaurantName}. All rights reserved.</span>
          <span>Made with care, served with love.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
