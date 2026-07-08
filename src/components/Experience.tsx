const Experience = () => {
  const experiences = [
    {
      role: 'Freelance Video Editor',
      company: 'Self-Employed',
      period: '2021 - Present',
      description: 'Creating professional video content for YouTube creators, businesses, and content makers. Specializing in video editing, color grading, and motion graphics.'
    },
    {
      role: 'Photo Editor & Thumbnail Designer',
      company: 'Content Creator Network',
      period: '2022 - Present',
      description: 'Designing eye-catching thumbnails and promotional posters for YouTube channels and social media campaigns. Achieving 40%+ click-through rates.'
    },
    {
      role: 'Creative Content Producer',
      company: 'Digital Marketing Agency',
      period: '2020 - 2021',
      description: 'Produced multimedia content for client campaigns, handled video editing, photo retouching, and social media graphics.'
    },
    {
      role: 'Junior Video Editor',
      company: 'Media Production Studio',
      period: '2019 - 2020',
      description: 'Assisted in editing promotional videos, commercials, and corporate content. Learned industry-standard editing techniques and workflows.'
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>{exp.role}</h3>
                <p className="company">{exp.company}</p>
                <p className="period">{exp.period}</p>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience