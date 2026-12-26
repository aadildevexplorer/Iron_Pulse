const plans = [
  {
    name: 'Basic',
    price: '29',
    period: 'per month',
    description: 'Everything you need to get started and build a solid routine.',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: '1 group class per week', included: true },
      { text: 'Personal training sessions', included: false },
      { text: 'Nutrition guidance', included: false },
    ],
    featured: false,
    cta: 'Choose Basic',
  },
  {
    name: 'Pro',
    price: '59',
    period: 'per month',
    description: 'Our most popular plan for serious results and full access.',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: 'Unlimited group classes', included: true },
      { text: '2 personal training sessions / mo', included: true },
      { text: 'Nutrition guidance', included: false },
    ],
    featured: true,
    cta: 'Choose Pro',
  },
  {
    name: 'Elite',
    price: '99',
    period: 'per month',
    description: 'The complete package for maximum performance and transformation.',
    features: [
      { text: 'Full gym floor access', included: true },
      { text: 'Locker room & showers', included: true },
      { text: 'Unlimited group classes', included: true },
      { text: '8 personal training sessions / mo', included: true },
      { text: 'Personalized nutrition plan', included: true },
    ],
    featured: false,
    cta: 'Choose Elite',
  },
]

function CheckIcon() {
  return (
    <svg className="plan-check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg className="plan-check" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Pricing() {
  const handleJoin = (e) => {
    e.preventDefault()
    const el = document.querySelector('#cta')
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="pricing-header">
          <p className="section-label">Membership Plans</p>
          <h2 className="section-heading" id="pricing-heading">
            Simple plans, <span className="accent">real results</span>
          </h2>
          <p className="section-intro">
            No hidden fees. No long-term lock-ins. Pick the plan that matches your goals and get
            started today.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`plan-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
              {plan.featured && <span className="plan-badge">Most Popular</span>}
              <span className="plan-tier">{plan.name}</span>
              <div className="plan-price">
                <span className="plan-currency">$</span>
                <span className="plan-amount">{plan.price}</span>
              </div>
              <p className="plan-period">{plan.period}</p>
              <p className="plan-desc">{plan.description}</p>

              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f.text} className={f.included ? '' : 'muted'}>
                    {f.included ? <CheckIcon /> : <XIcon />}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              <a
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
                href="#cta"
                onClick={handleJoin}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
