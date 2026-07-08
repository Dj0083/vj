const Projects = () => {
  const projects = [
    {
      title: 'YouTube Channel Branding',
      category: 'Video Editing',
      icon: '🎬',
      description: 'Complete channel rebranding with custom intros, outros, and transitions. Increased viewer engagement by 35%.',
      tags: ['Premiere Pro', 'Motion Graphics', 'Branding']
    },
    {
      title: 'Thumbnail Design Collection',
      category: 'Photo Editing',
      icon: '🎨',
      description: 'Designed 100+ custom thumbnails for various YouTube channels achieving average CTR of 42%.',
      tags: ['Photoshop', 'Thumbnail Design', 'YouTube']
    },
    {
      title: 'Corporate Video Production',
      category: 'Video Editing',
      icon: '🏢',
      description: 'Full production and editing of corporate promotional videos. Professional color grading and sound design.',
      tags: ['DaVinci Resolve', 'Color Grading', 'Corporate']
    },
    {
      title: 'Social Media Content Package',
      category: 'Photo & Video',
      icon: '📱',
      description: 'Created 50+ pieces of social media content including reels, stories, and static posts for brands.',
      tags: ['Adobe Suite', 'Social Media', 'Design']
    },
    {
      title: 'Podcast Intro/Outro Production',
      category: 'Audio/Video',
      icon: '🎙️',
      description: 'Produced custom audio branding and visual intros for multiple podcast series.',
      tags: ['Premiere Pro', 'Audio Editing', 'Branding']
    },
    {
      title: 'Event Video Documentation',
      category: 'Video Editing',
      icon: '🎥',
      description: 'Edited and produced highlight reels and promotional videos from live events and conferences.',
      tags: ['Event Video', 'Editing', 'Motion Graphics']
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                {project.icon}
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3>{project.title}</h3>
                  <span className="category">{project.category}</span>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects