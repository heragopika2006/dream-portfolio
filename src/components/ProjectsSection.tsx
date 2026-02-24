import { motion } from "framer-motion";
import { ExternalLink, Music, Trash2 } from "lucide-react";

const projects = [
  {
    icon: Music,
    title: "Music Application",
    tech: ["HTML", "CSS", "JavaScript", "Java", "MySQL"],
    description:
      "A web-based music streaming app with user authentication, playlist management, and seamless music playback. Built with a focus on smooth functionality and efficient data handling.",
  },
  {
    icon: Trash2,
    title: "Trash-Xpert",
    tech: ["Web Technologies", "Smart Solutions"],
    description:
      "An intelligent waste management solution designed to optimize trash collection and promote sustainable practices through smart technology and user-friendly interfaces.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-10" />

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/40 hover:glow-sm transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-primary/10">
                    <p.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-mono rounded-md bg-secondary text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
