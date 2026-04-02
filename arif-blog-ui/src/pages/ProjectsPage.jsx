import { useEffect } from "react";
import useProjectStore from "../store/useProjectStore";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const ProjectsPage = () => {
  const { projects, fetchProjects } = useProjectStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Animasyon Varyantları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Kartlar arası akış süresi
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {projects.map((project) => (
        <motion.div
          key={project.id}
          variants={itemVariants}
          whileHover={{
            y: -10,
            transition: { duration: 0.3 },
          }}
          className="p-6 border border-(--border) rounded-2xl bg-(--code-bg)/10 backdrop-blur-sm hover:border-(--accent)/40 transition-colors shadow-sm group"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-mono bg-(--accent)/10 text-(--accent) px-2 py-1 rounded border border-(--accent)/20">
              {project.status}
            </span>
          </div>

          <h3 className="text-xl font-bold mb-2 text-(--text-h) group-hover:text-(--accent) transition-colors">
            {project.title}
          </h3>

          <p className="text-sm opacity-70 mb-4 leading-relaxed line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="text-[11px] bg-(--bg) px-2 py-1 rounded border border-(--border) opacity-80"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold hover:text-(--accent) flex items-center gap-1 transition-colors"
            >
              Demo <span className="text-xs">↗</span>
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold opacity-50 hover:opacity-100 transition-opacity"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProjectsPage;
