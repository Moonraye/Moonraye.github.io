export default function Card({ project, hidden }) {
  return (
    <article className="w-full shrink-0 px-3 lg:w-1/3" inert={hidden || undefined}>
      <div className="bg-white dark:bg-gray-800 h-full min-h-80 flex flex-col rounded-lg shadow-lg p-5">
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mb-1">{project.type}</p>
        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-3">{project.description}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{project.stack}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
          {project.links.map(({ label, url }) => (
            <a
              key={url}
              className="text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${project.title}`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
