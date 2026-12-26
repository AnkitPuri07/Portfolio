import React from 'react';
import { motion } from 'framer-motion';

function SkillCard({ Name }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="w-40 sm:w-44 glass rounded-2xl card-hover gradient-border group flex items-center justify-center p-6"
    >
      <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors text-center">
        {Name}
      </h3>
    </motion.div>
  );
}

export default SkillCard;
