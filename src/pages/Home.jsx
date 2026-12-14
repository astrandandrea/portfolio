import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import "../styles/home.css";
import "../styles/project.css";

const skills = [
  "UX/UI Design",
  "Interaction Design",
  "User Research",
  "Prototyping",
  "Wireframing",
  "Design Systems",
  "Figma",
  "FigJam",
  "React",
  "Vue.js",
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "Swift",
  "SpriteKit",
  "React Native",
  "Python",
  "C#",
  "C++",
  "Unity",
  "D3.js",
  "Supabase",
  "AWS",
  "DynamoDB",
  "API Integration",
  "GitHub",
  "Blender",
  "MATLAB",
  "Information Visualization",
  "Computer Graphics",
  "AI supported developing",
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="home-content">

        <section id="about" className="intro-section">

          <div className="intro-profile">

            <img
              src="/images/about/portrait.png"
              alt="Andrea Åstrand"
              className="intro-image"
            />

            <div className="intro-buttons">

              <a
                href="https://www.linkedin.com/in/andrea-åstrand/"
                target="_blank"
                rel="noopener noreferrer"
                className="outline-button"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>

          <div className="intro-content">

            <p>
              I'm a Media Technology and Engineering student
              with a main interest for UX/UI design, frontend
              development and information visualisation. I enjoy combining creativity and technology to
              create visually engaging digital experiences.
            </p>

            <div className="intro-skills">

              <span className="section-label">
                DESIGN & DEVELOPMENT
              </span>

              <div className="skills-list">
                {skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </section>

        <section id="work" className="work-section">

          <div className="work-heading">

            <h2>Selected projects</h2>

            <span className="section-label">
              01 — {String(projects.length).padStart(2, "0")}
            </span>

          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

        </section>

      </div>
    </>
  );
}
