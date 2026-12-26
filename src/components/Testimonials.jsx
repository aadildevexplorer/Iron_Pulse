const testimonials = [
  {
    quote:
      "IronPulse completely changed the way I train. The coaches actually care, the equipment is top-notch, and I've never felt stronger.",
    name: 'James Walker',
    meta: 'Member for 2 years',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
  },
  {
    quote:
      "The group classes are addictive. I came in nervous and out of shape — now I'm here five days a week and loving every minute of it.",
    name: 'Priya Sharma',
    meta: 'Member for 1 year',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
  },
  {
    quote:
      "Best gym in town, hands down. Clean space, serious equipment, and a community that keeps you accountable. Worth every penny.",
    name: 'Daniel Kim',
    meta: 'Member for 8 months',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="testimonial-stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="star" aria-hidden="true">
          <path d="M12 3.8l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 18.87 6.1 21.98l1.13-6.58L2.45 10.74l6.6-.96L12 3.8z" fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-label">Testimonials</p>
            <h2 className="section-heading" id="testimonials-heading">
              Real people. <span className="accent">Real results.</span>
            </h2>
          </div>
          <div className="section-header-right">
            <p>
              Don&apos;t just take our word for it — hear from the members who show up, put in the
              work, and see the difference.
            </p>
          </div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name}>
              <div className="testimonial-quote-mark" aria-hidden="true">“</div>
              <Stars count={t.rating} />
              <p className="testimonial-quote">{t.quote}</p>
              <div className="testimonial-author">
                <img className="testimonial-avatar" src={t.avatar} alt={t.name} loading="lazy" decoding="async" />
                <div>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-meta">{t.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
