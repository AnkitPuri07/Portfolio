import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from "../ProjectCard/ProjectCard";
import ProjectModal from "../ProjectModal/ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const ProjectsInfo = [
    {
      id: "1",
      name: "CivicConnect",
      img: "/projects/civicconnect.png",
      tech: ["React", "Spring Boot", "PostgreSQL"],
      description: "A complaint platform where citizens submit, track and rate complaints, and administrators review and assign them to staff.",
      solved: "Citizens can reach authorities directly and see who is handling their complaint.",
    },
    {
      id: "2",
      name: "BookVerse",
      img: "/projects/bookverse.png",
      tech: ["Next.js", "Spring Boot", "PostgreSQL"],
      description: "Track books you've read, then exchange or sell them. 3rd place in a college backend competition.",
      solved: "Read books sitting unused can find a new reader at a fair price. I worked on database and system design, including load balancing.",
    },
    {
      id: "3",
      name: "LevellingUp",
      img: "/projects/levellingup.png",
      tech: ["Next.js", "Spring Boot", "PostgreSQL"],
      description: "Tasks, journal, daily to yearly goals, XP, achievements and streak freezers.",
      solved: "Helps me track my progress and stay motivated to finish tasks. A mobile app is planned.",
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-grid">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">My Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] mx-auto rounded-full mb-4" />
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
            Click a project to see what it does, what I solved, and the tech stack behind it.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {ProjectsInfo.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </motion.div>
          ))}
        </motion.div>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}

export default Projects;
