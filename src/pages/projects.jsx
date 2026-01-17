import React from 'react';

const projects = [
  {
    title: "Animal Farm",
    description: "A full-stack web application demonstrating animal management and interactive features. Built with React, Node.js, and TailwindCSS.",
    url: "https://animal-farm-six.vercel.app",
    tech: ["React", "Node.js", "TailwindCSS"],
  },
  // You can add more projects here like:
  // {
  //   title: "Project Name",
  //   description: "Short description",
  //   url: "https://project-link.com",
  //   tech: ["Tech1", "Tech2"],
  // },
];

function Projects() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-green-200 to-green-400 p-8 flex flex-col gap-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 text-center">
        My <span className="text-green-700">Projects</span>
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:scale-105 transform transition"
          >
            <h2 className="text-2xl font-bold text-gray-800">{project.title}</h2>
            <p className="text-gray-700 mt-2">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  className="bg-green-700 text-white px-3 py-1 rounded-full text-sm font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition text-center"
            >
              Visit Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
