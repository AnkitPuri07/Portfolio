import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, ServerCog, Wrench } from 'lucide-react';
import techIcons from './techIcons';

function TechChip({ name }) {
  const entry = techIcons[name];
  const Icon = entry ? entry.icon : null;

  return (
    <motion.span
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)]/40 transition-colors"
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0" style={{ color: entry.color }} />}
      {name}
    </motion.span>
  );
}

function Layer({ icon: LayerIcon, title, subtitle, groups, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative w-full"
    >
      <div className="glass rounded-2xl p-6 sm:p-8 card-hover">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] flex-shrink-0">
            <LayerIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="text-sm text-[var(--text-muted)]">{subtitle}</p>
          </div>
        </div>

        <div className="space-y-4">
          {groups.map((group) => (
            <div key={group.label}>
              {group.label && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
                  {group.label}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechChip key={item} name={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Connector() {
  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="w-1 h-10 rounded-full bg-gradient-to-b from-[var(--accent-primary)] to-[var(--accent-secondary)] origin-top"
      />
    </div>
  );
}

function Skills() {
  const layers = [
    {
      icon: Monitor,
      title: "Frontend",
      subtitle: "What users see and click",
      groups: [
        {
          label: null,
          items: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
        },
      ],
    },
    {
      icon: ServerCog,
      title: "Backend",
      subtitle: "Logic, APIs, security and data",
      groups: [
        { label: "APIs", items: ["REST APIs", "gRPC", "Microservices", "Feign Client"] },
        { label: "Security", items: ["Keycloak"] },
        { label: "Data", items: ["PostgreSQL", "Oracle", "Redis"] },
        { label: "Messaging", items: ["RabbitMQ"] },
        { label: "Core", items: ["Java", "Spring Boot"] },
      ],
    },
    {
      icon: Wrench,
      title: "Tools",
      subtitle: "How I build, test and ship",
      groups: [
        {
          label: null,
          items: ["Docker", "Linux", "Git", "GitHub", "Postman", "Swagger"],
        },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 md:px-8 bg-grid">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] mx-auto rounded-full mb-4" />
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
            My stack in three layers, from what users see down to how it ships.
          </p>
        </motion.div>

        <div className="flex flex-col items-center">
          {layers.map((layer, index) => (
            <React.Fragment key={layer.title}>
              <Layer {...layer} index={index} />
              {index < layers.length - 1 && <Connector />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
