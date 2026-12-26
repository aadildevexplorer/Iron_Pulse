const programs = [
  {
    num: '01',
    title: 'Strength Training',
    description:
      'Build raw power and lean muscle with our fully equipped free-weight zone and structured strength programs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.5 6.5h11v11h-11z" />
        <path d="M6.5 9H4v6h2.5M17.5 9H20v6h-2.5M9 9v6M15 9v6" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Cardio & HIIT',
    description:
      'Torch calories and boost endurance with high-energy intervals, treadmills, bikes, and guided conditioning sessions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Personal Training',
    description:
      'Get a plan built around you. Our certified coaches guide every rep so you hit your goals faster and safer.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Group Classes',
    description:
      'Find your crew. From yoga to boxing, our group sessions bring the energy, motivation, and fun to every workout.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
]

function Marquee() {
  const items = ['Strength', 'Conditioning', 'Community', 'Discipline', 'Results', 'Power']
  // duplicate for seamless loop
  const track = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span className="marquee-group" key={`${item}-${i}`}>
            <span className="marquee-item">{item}</span>
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Programs() {
  return (
    <>
      <Marquee />
      <section className="programs" id="programs" aria-labelledby="programs-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Our Programs</p>
              <h2 className="section-heading" id="programs-heading">
                Train the way <br />
                <span className="accent">you want</span>
              </h2>
            </div>
            <div className="section-header-right">
              <p>
                Whether you want to build muscle, burn fat, or move better — we have a program
                designed to get you there.
              </p>
            </div>
          </div>

          <div className="programs-grid">
            {programs.map((p) => (
              <article className="program-card" key={p.num}>
                <span className="program-num">{p.num}</span>
                <div className="program-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <span className="program-link">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
