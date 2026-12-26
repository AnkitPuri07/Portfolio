import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative glass rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 p-2 rounded-full glass text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={project.img}
              alt={`${project.name} screenshot`}
              className="w-full h-52 sm:h-64 object-cover rounded-t-3xl"
            />

            <div className="p-6 sm:p-8 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold gradient-text">{project.name}</h3>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent-primary)] mb-2">
                  Description
                </h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">{project.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent-primary)] mb-2">
                  What I Solved
                </h4>
                <p className="text-[var(--text-secondary)] leading-relaxed">{project.solved}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--accent-primary)] mb-2">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full text-sm font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
