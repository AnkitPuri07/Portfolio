import React from 'react';
import { motion } from 'framer-motion';

function ProjectCard({ project, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-64 sm:w-72 md:w-80 rounded-2xl overflow-hidden glass gradient-border text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
      aria-label={`Open details for ${project.name}`}
    >
      <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden">
        <motion.img
          className="w-full h-full object-cover"
          src={project.img}
          alt={`${project.name} screenshot`}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[var(--bg-card)]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-2">{project.name}</h3>
          <p className="text-sm text-[var(--text-muted)] mb-4 line-clamp-2">{project.description}</p>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white text-sm font-semibold w-max">
            View Details
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export default ProjectCard;
