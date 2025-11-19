import { useEffect, useRef, useState } from 'react'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [filter, setFilter] = useState('all')
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration, product management, and user authentication.',
      image: '🛍️',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'fullstack',
      link: '#',
      github: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team collaboration features.',
      image: '✅',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      category: 'frontend',
      link: '#',
      github: '#',
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Data visualization dashboard with interactive charts, real-time data updates, and export features.',
      image: '📊',
      tags: ['React', 'Chart.js', 'Express', 'PostgreSQL'],
      category: 'fullstack',
      link: '#',
      github: '#',
    },
    {
      id: 4,
      title: 'Social Media App',
      description: 'Social networking platform with user profiles, messaging, and feed generation algorithms.',
      image: '👥',
      tags: ['React Native', 'Node.js', 'MongoDB'],
      category: 'mobile',
      link: '#',
      github: '#',
    },
    {
      id: 5,
      title: 'Weather App',
      description: 'Real-time weather application with location-based forecasts and weather alerts.',
      image: '⛅',
      tags: ['React', 'API Integration', 'Tailwind CSS'],
      category: 'frontend',
      link: '#',
      github: '#',
    },
    {
      id: 6,
      title: 'CMS Platform',
      description: 'Headless CMS for content management with API-first approach and multi-language support.',
      image: '📝',
      tags: ['Next.js', 'GraphQL', 'PostgreSQL'],
      category: 'fullstack',
      link: '#',
      github: '#',
    },
  ]

  const categories = ['all', 'frontend', 'fullstack', 'mobile']
  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container-custom">
        <h2 className="section-title">Featured Projects</h2>

        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold capitalize transition-all ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              {cat === 'all' ? 'All Projects' : cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No projects found in this category.</p>
          </div>
        )}

        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">Interested in seeing more?</p>
          <a href="#" className="btn-primary shadow-lg">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
