import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight
} from "lucide-react";

import projects from "../data/projects";
import ProjectGallery from "../components/ProjectGallery";
import "../styles/project.css";

export default function Project() {
  const { id } = useParams();

  const projectIndex = projects.findIndex(
    (project) => project.id === id
  );

  const project = projects[projectIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!project) {
    return (
      <section className="project-not-found">
        <h1>Project not found.</h1>
        <Link to="/">Back to homepage</Link>
      </section>
    );
  }

  const nextProject =
    projects[(projectIndex + 1) % projects.length];

  const tags = [
    ...new Set([
      ...project.technologies,
      ...project.skills
    ])
  ];

  return (
    <article className="project-page">

      <header
        className="project-header"
        style={{ paddingBottom: "20px" }}
      >

        <a href="/#work" className="back-link">
          <ArrowLeft size={18} />
          Back to all projects
        </a>

        <h1>{project.title}</h1>

      </header>

      <section
        className="project-overview"
        style={{
          maxWidth: "950px",
          margin: "0",
          paddingTop: "0",
          paddingBottom: "40px"
        }}
      >

        <div className="overview-text">
          {project.details.split(/\n\s*\n/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="project-tags overview-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="project-external-link"
          >
            View live project
            <ArrowUpRight size={18} />
          </a>
        )}

      </section>

      <ProjectGallery project={project} />

      <Link
        to={`/project/${nextProject.id}`}
        className="next-project"
      >
        <div>
          <span className="section-label">
            NEXT PROJECT
          </span>

          <h2>{nextProject.title}</h2>
        </div>

        <ArrowRight size={40} strokeWidth={1.5} />
      </Link>

    </article>
  );
}
