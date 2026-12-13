import type { ProjectsData } from "./ProjectsData";
import projects from "./ProjectsData";
import Buttons from "../Buttons/Buttons";

export default function Projects() {
  return (
    <section id="projects">
      <h2>
        <span role="img" aria-label="rocket">
          🚀
        </span>
        Some Things I've Built
      </h2>
      <div className="grid grid-cols-1 gap-y-12 gap-x-28 lg:grid-cols-2">
        {projects.map((project: ProjectsData) => (
          <div key={project.id}>
            <div className="flex aspect-[3/2] w-full items-center justify-center overflow-hidden shadow-xl/30">
              <img
                src={project.image}
                alt={project.description}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="w-full p-6 md:p-8">
              <h3>{project.name}</h3>
              <p className="text-gray-900 italic mt-3">{project.description}</p>
              <p className="mt-4 mb-4">Development Tools:</p>
              <ul>
                {project.tools.map((tool, index) => (
                  <li key={index} className="list-disc marker:text-sky-400">
                    {tool}
                  </li>
                ))}
              </ul>
              <a
                className="border-b-2 border-b-orange-400 inline-block mt-12"
                href={project.link}
                aria-label={`View ${project.name} project`}
                target="_blank"
                rel="noopener"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <Buttons
          text="More On Github"
          href="https://github.com/DavideCannerozzi"
          target="_blank"
        />
      </div>
    </section>
  );
}
