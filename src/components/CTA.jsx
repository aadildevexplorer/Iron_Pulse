export default function CTA() {
  return (
    <section className="cta" id="cta" aria-labelledby="cta-heading">
      <div className="cta-bg" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=80"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="cta-overlay" />
      </div>
      <div className="container cta-inner">
        <p className="section-label">Ready to transform?</p>
        <h2 className="cta-heading" id="cta-heading">
          Stop waiting.
          <br />
          <span className="accent">Start lifting.</span>
        </h2>
        <p className="cta-lead">
          Your first session is on us. Come feel the energy, meet the coaches, and see why
          IronPulse is where goals become reality.
        </p>
        <div className="cta-actions">
          <a className="btn btn-primary" href="mailto:hello@ironpulse.gym">
            Claim Your Free Pass
          </a>
          <p className="cta-note">No commitment. No pressure. Just show up.</p>
        </div>
      </div>
    </section>
  )
}
