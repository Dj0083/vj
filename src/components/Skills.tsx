import React from 'react'

const Skills = () => {
  const skills = {
    'Video Editing': ['Adobe Premiere Pro', 'Final Cut Pro', 'DaVinci Resolve', 'Color Grading', 'Motion Graphics'],
    'Photo Editing': ['Adobe Photoshop', 'Lightroom', 'Thumbnail Design', 'Poster Design', 'Image Retouching'],
    'Design': ['UI/UX Design', 'Social Media Graphics', 'Branding', 'Typography', 'Layout Design'],
    'Tools & Software': ['Adobe Creative Suite', 'Figma', 'Canva Pro', 'Blender', 'After Effects']
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills & Expertise</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-card">
              <h3>{category}</h3>
              <ul>
                {items.map((skill) => (
                  <li key={skill}>
                    <span className="skill-dot">●</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills