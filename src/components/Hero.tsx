import profileImage from '../assets/hero.png'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1>Vihanga Jayakody</h1>
          <p className="subtitle">Video Editor | Photo Editor | Creative Professional</p>
          <p className="description">
            Crafting visual stories through professional video and photo editing.
            Specializing in thumbnails, posters, and engaging multimedia content.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>

        <div className="hero-aside">
          <div className="hero-image-wrap">
            <div className="hero-image-glow"></div>
            <img
              src={profileImage}
              alt="Vihangaa Jayakody"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero