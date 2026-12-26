const features = [
  {
    title: 'Modern Equipment',
    text: 'Top-tier machines and free weights, maintained to the highest standard.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Expert Coaches',
    text: 'Certified trainers who bring knowledge, energy, and real accountability.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 1 0-16 0" />
      </svg>
    ),
  },
  {
    title: 'Flexible Hours',
    text: 'Open early to late, so your workout fits your life — not the other way around.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: 'Supportive Community',
    text: 'A gym culture that lifts you up. Train alongside people who want to see you win.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
]

export default function WhyUs() {
  return (
    <section className="why" id="why-us" aria-labelledby="why-heading">
      <div className="container why-grid">
        <div className="why-media">
          <div className="why-media-frame" aria-hidden="true" />
          <img
            className="why-media-main"
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=80"
            alt="Athlete training with dumbbells inside a modern gym"
            loading="lazy"
            decoding="async"
          />
          <div className="why-media-badge">
            <span className="badge-value">10+</span>
            <span className="badge-label">Years of <br />Excellence</span>
          </div>
        </div>

        <div className="why-content">
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-heading" id="why-heading">
            More than a gym.
            <br />
            <span className="accent">It&apos;s a lifestyle.</span>
          </h2>
          <p className="section-intro">
            IronPulse was built for people who are serious about change. We combine premium
            facilities, real coaching, and an atmosphere that pushes you to show up and level up.
          </p>

          <div className="why-features">
            {features.map((f) => (
              <div className="why-feature" key={f.title}>
                <div className="why-feature-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            className="btn btn-primary"
            href="#pricing"
            onClick={(e) => {
              e.preventDefault()
              const el = document.querySelector('#pricing')
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
            }}
          >
            Get a Free Pass
          </a>
        </div>
      </div>
    </section>
  )
}
