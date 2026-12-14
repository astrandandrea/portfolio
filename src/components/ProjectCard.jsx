import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className={`project-card ${
        index % 2 !== 0 ? "project-card-reversed" : ""
      }`}
    >
      <div className="project-card-content">

        <span className="project-card-meta">
          {String(index + 1).padStart(2, "0")} / {project.category}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className="project-read-more">
          Explore project
          <ArrowUpRight size={20} strokeWidth={1.5} />
        </div>

      </div>

      <div
        className={`project-card-image ${
          project.portrait ? "portrait-cover" : ""
        }`}
      >
        {project.cover ? (
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
          />
        ) : project.videos?.length > 0 ? (
          <video
            src={project.videos[0]}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={project.title}
          />
        ) : null}
      </div>

    </Link>
  );
}
