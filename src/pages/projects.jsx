const projects = [
  {
    title: "KAMPAT Roofing Website",
    description:
      "A modern business website built with React and TailwindCSS for showcasing services, projects, and contact information with a clean, professional design.",
    url: "https://kampat-roofing-website.vercel.app",
    tech: ["React", "TailwindCSS", "Vite"],
  },
  {
    title: "Animal Farm",
    description:
      "A full‑stack web application showcasing animal management features. Built with React, Node.js, and TailwindCSS.",
    url: "https://animal-farm-six.vercel.app/",
    tech: ["React", "Node.js", "TailwindCSS"],
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-gray-50 px-6 md:px-16 py-20 flex flex-col gap-12"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 text-center">
        My <span className="text-gray-600">Projects</span>
      </h1>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-3xl shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 p-6 flex flex-col justify-between"
          >
            {/* Project Details */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                {project.title}
              </h2>

              <p className="text-gray-700 mt-3 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-xs sm:text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Link */}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-gray-800 text-white px-6 py-2 rounded-xl font-semibold hover:bg-black transition text-center"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
