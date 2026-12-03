import { useEffect, useState } from "react";
import Card from "./Card.jsx";
import Carousel from "./Carousel.jsx";
import projectsData from "./data/projects-data.json";

const desktop = "(min-width: 64rem)";
const getVisibleCount = () => (window.matchMedia(desktop).matches ? 3 : 1);

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);

  useEffect(() => {
    const query = window.matchMedia(desktop);
    const onChange = () => {
      const count = getVisibleCount();
      setVisibleCount(count);
      setCurrentIndex((index) => Math.min(index, Math.max(0, projectsData.length - count)));
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const lastIndex = Math.max(0, projectsData.length - visibleCount);
  const index = Math.min(currentIndex, lastIndex);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mb-6 lg:mb-12">
      <h2 id="projects-heading" className="text-3xl font-bold text-center lg:mb-8">Selected Projects</h2>
      <div className="relative mx-2 my-5 px-7 sm:mx-6">
        <Carousel
          canGoPrev={index > 0}
          canGoNext={index < lastIndex}
          onPrev={() => setCurrentIndex(Math.max(0, index - 1))}
          onNext={() => setCurrentIndex(Math.min(lastIndex, index + 1))}
        />
        <div className="overflow-hidden py-3">
          <p className="sr-only" aria-live="polite">
            Showing projects {index + 1} to {Math.min(index + visibleCount, projectsData.length)} of {projectsData.length}
          </p>
          <div className="flex transition-transform duration-300 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * (100 / visibleCount)}%)` }}>
            {projectsData.map((project, i) => (
              <Card key={project.id} project={project} hidden={i < index || i >= index + visibleCount} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
