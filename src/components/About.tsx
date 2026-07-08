import React from 'react'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a creative professional specializing in video editing and photo manipulation.
              With a passion for visual storytelling, I create compelling content that captures attention
              and engages audiences across different platforms.
            </p>
            <p>
              Whether it's creating eye-catching YouTube thumbnails, designing promotional posters,
              or editing high-quality videos, I bring technical expertise and creative vision to every project.
              I'm committed to delivering professional results that exceed expectations.
            </p>
            <p>
              Let's collaborate and bring your creative ideas to life!
            </p>
          </div>
          <div className="about-info">
            <div className="info-item">
              <span className="label">Email:</span>
              <span className="value">vihangajayakody16@gmail.com</span>
            </div>
            <div className="info-item">
              <span className="label">Phone:</span>
              <span className="value">+94 76 050 3745</span>
            </div>
            <div className="info-item">
              <span className="label">Location:</span>
              <span className="value">Sri Lanka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About