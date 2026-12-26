export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=80"
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <p className="section-label hero-kicker">
          <span>Welcome to IronPulse</span>
        </p>

        <h1 className="hero-title">
          <span className="line">Build Your</span>
          <span className="line">
            <span className="outline">Best</span> <span className="accent">Body</span>
          </span>
        </h1>

        <p className="hero-lead">
          Push past your limits with world-class equipment, expert coaches, and a community
          that refuses to settle. Your strongest chapter starts here.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#pricing" onClick={(e) => handleScroll(e, '#pricing')}>
            Start Your Journey
          </a>
          <a className="btn btn-outline" href="#programs" onClick={(e) => handleScroll(e, '#programs')}>
            Explore Programs
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">
              500<span className="accent">+</span>
            </span>
            <span className="stat-label">Active Members</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              15<span className="accent">+</span>
            </span>
            <span className="stat-label">Expert Trainers</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              50<span className="accent">+</span>
            </span>
            <span className="stat-label">Weekly Classes</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line" />
        <span>Scroll Down</span>
      </div>
    </section>
  )
}
