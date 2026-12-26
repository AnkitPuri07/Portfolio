import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

function Experience() {
  const projects = [
    {
      name: "GIOMS (Government Integrated Office Management System)",
      points: [
        "Separated application instances and connected them using gRPC",
        "Optimized queries and implemented concurrent data fetching",
        "Worked with Redis",
        "Built the Section Designation feature and worked on its cache issue",
        "Developed APIs and worked on document security",
      ],
    },
    {
      name: "OPCR (Online Police Clearance Report)",
      points: [
        "Fixed a race condition while saving data",
        "Contributed to report generation with JasperReports",
        "Resolved address-related issues",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 md:px-8 bg-grid">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] mx-auto rounded-full mb-4" />
          <p className="text-[var(--text-muted)]">My professional work so far</p>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className="glass rounded-2xl p-6 card-hover"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)]">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">Java Software Developer Trainee</h3>
                <p className="text-[var(--text-secondary)] mb-2">Yenya Soft</p>
                <div className="flex items-center gap-2 text-[var(--text-muted)] text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>6 months</span>
                </div>
              </div>
            </div>
          </motion.div>

          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">{project.name}</h3>
              <ul className="space-y-2">
                {project.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[var(--text-secondary)]">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
