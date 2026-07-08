const Education = () => {
  const education = [
    {
      degree: 'Advanced Diploma in Video Production',
      institution: 'Digital Media Institute',
      year: '2020',
      details: 'Specialized in video editing, color grading, and motion graphics with industry-standard software.'
    },
    {
      degree: 'Certification in Photo Editing & Design',
      institution: 'Creative Academy Online',
      year: '2019',
      details: 'Mastered Adobe Photoshop, Lightroom, and advanced photo retouching techniques.'
    },
    {
      degree: 'Bachelor of Arts - Media & Communication',
      institution: 'University of Technology',
      year: '2021',
      details: 'Focused on digital media, communication design, and creative production.'
    },
    {
      degree: 'Certified Professional Editor',
      institution: 'Adobe Learning Academy',
      year: '2022',
      details: 'Advanced certification in Adobe Premiere Pro and professional video editing workflows.'
    }
  ]

  return (
    <section id="education" className="education">
      <div className="container">
        <h2>Education & Certifications</h2>
        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="card-header">
                <h3>{edu.degree}</h3>
                <span className="year">{edu.year}</span>
              </div>
              <p className="institution">{edu.institution}</p>
              <p className="details">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education