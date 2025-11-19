export default function ProjectCard({ project }) {
  return (
    <div className="card h-full flex flex-col group">
      <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{project.image}</div>

      <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {project.title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 text-sm rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <a
          href={project.link}
          className="flex-1 text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          aria-label={`View ${project.title}`}
        >
          Live Demo
        </a>
        <a
          href={project.github}
          className="flex-1 text-center px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors"
          aria-label={`View ${project.title} source code`}
        >
          GitHub
        </a>
      </div>
    </div>
  )
}
