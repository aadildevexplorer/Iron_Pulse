const trainers = [
  {
    name: 'Marcus Cole',
    role: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    alt: 'Male fitness coach in a gym',
  },
  {
    name: 'Sarah Lane',
    role: 'HIIT & Functional Training',
    image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=800&q=80',
    alt: 'Female fitness coach smiling',
  },
  {
    name: 'David Reyes',
    role: 'Boxing & Performance',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
    alt: 'Male boxing coach training',
  },
]

function SocialIcon({ type }) {
  if (type === 'ig') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm11 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function Trainers() {
  return (
    <section className="trainers" id="trainers" aria-labelledby="trainers-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-label">Our Trainers</p>
            <h2 className="section-heading" id="trainers-heading">
              Meet the <span className="accent">experts</span>
            </h2>
          </div>
          <div className="section-header-right">
            <p>
              Passionate, certified, and in your corner. Our coaches bring the knowledge and
              motivation to help you perform at your best.
            </p>
          </div>
        </div>

        <div className="trainers-grid">
          {trainers.map((t) => (
            <article className="trainer-card" key={t.name}>
              <div className="trainer-photo">
                <img src={t.image} alt={t.alt} loading="lazy" decoding="async" />
                <div className="trainer-photo-overlay" aria-hidden="true" />
              </div>
              <div className="trainer-info">
                <div>
                  <h3>{t.name}</h3>
                  <p className="trainer-role">{t.role}</p>
                </div>
                <div className="trainer-socials" aria-label={`${t.name} social links`}>
                  <a href="https://www.instagram.com" target="_blank" rel="noreferrer noopener" aria-label={`${t.name} on Instagram`}>
                    <SocialIcon type="ig" />
                  </a>
                  <a href="https://x.com" target="_blank" rel="noreferrer noopener" aria-label={`${t.name} on X`}>
                    <SocialIcon type="x" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
