const programLinks = ['Strength Training', 'Cardio & HIIT', 'Personal Training', 'Group Classes', 'Yoga & Mobility']
const companyLinks = ['About Us', 'Our Trainers', 'Membership', 'Schedule', 'Contact']

function Social({ label, href, children }) {
  return (
    <a className="footer-social" href={href} target="_blank" rel="noreferrer noopener" aria-label={label}>
      {children}
    </a>
  )
}

export default function Footer() {
  const handleAnchor = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a className="brand footer-brand" href="#home" onClick={(e) => handleAnchor(e, '#home')}>
            <span className="brand-icon" aria-hidden="true">⚡</span>
            Iron<span>Pulse</span>
          </a>
          <p className="footer-tagline">
            Build strength, confidence, and a healthier you. Train with purpose at IronPulse.
          </p>
          <div className="footer-socials">
            <Social label="Instagram" href="https://www.instagram.com">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
              </svg>
            </Social>
            <Social label="X" href="https://x.com">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Social>
            <Social label="Facebook" href="https://www.facebook.com">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
              </svg>
            </Social>
            <Social label="YouTube" href="https://www.youtube.com">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 00-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 00.5 6.2 31.2 31.2 0 000 12a31.2 31.2 0 00.61 5.8 3 3 0 002.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 002.11-2.13A31.2 31.2 0 0024 12a31.2 31.2 0 00-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
              </svg>
            </Social>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Programs</h4>
          <ul className="footer-links">
            {programLinks.map((l) => (
              <li key={l}>
                <a href="#programs" onClick={(e) => handleAnchor(e, '#programs')}>{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            {companyLinks.map((l) => (
              <li key={l}>
                <a href="#why-us" onClick={(e) => handleAnchor(e, '#why-us')}>{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Get in touch</h4>
          <ul className="footer-contact">
            <li>
              <span className="footer-contact-label">Address</span>
              <p>128 Forge Street, Brooklyn, NY 11201</p>
            </li>
            <li>
              <span className="footer-contact-label">Phone</span>
              <p><a href="tel:+12155550134" className="footer-contact-link">(215) 555-0134</a></p>
            </li>
            <li>
              <span className="footer-contact-label">Email</span>
              <p><a href="mailto:hello@ironpulse.gym" className="footer-contact-link">hello@ironpulse.gym</a></p>
            </li>
            <li>
              <span className="footer-contact-label">Hours</span>
              <p>Mon – Sat: 5:00 AM – 11:00 PM<br />Sunday: 7:00 AM – 8:00 PM</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} IronPulse Gym. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#home" onClick={(e) => handleAnchor(e, '#home')}>Privacy Policy</a>
          <a href="#home" onClick={(e) => handleAnchor(e, '#home')}>Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
