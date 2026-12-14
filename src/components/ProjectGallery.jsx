export default function ProjectGallery({ project }) {
  const isBachelor = project.id === "bachelor-project";

  return (
    <div
      className={`project-gallery ${
        isBachelor ? "bachelor-gallery" : ""
      }`}
    >

      {project.videos?.length > 0 && (
        <div className="gallery-grid">
          {project.videos.map((video) => (
            <video
              key={video}
              className="project-video"
              src={video}
              controls
              playsInline
              preload="metadata"
            />
          ))}
        </div>
      )}

      {project.images.length > 0 && (
        <div
          className={`gallery-grid ${
            project.portrait ? "portrait-gallery" : ""
          }`}
        >
          {project.images.map((image, index) => (
            <div
              className="gallery-image"
              key={image}
            >
              <img
                src={image}
                alt={`${project.title} — screenshot ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
