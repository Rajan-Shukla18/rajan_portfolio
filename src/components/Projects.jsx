import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";

const project = {
  title: "RTO System Application",
  tagline: "Digitizing regional transport operations, end to end",
  description:
    "Full-stack web app with role-based access for Admin and Citizens. Handles vehicle registration, licenses, insurance and owner records with a clean animated UI.",
  image: "/Projects/rto_dashboard.png",
  tags: ["React 19", "Node.js", "Express 5", "SQLite3", "Tailwind CSS"],
  git: "https://github.com/Rajan-Shukla18",
};

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <motion.div
        className="container mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A showcase of my recent work focusing on clean architecture, practical solutions, and high performance.
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="group bg-card/40 backdrop-blur-xs border border-border rounded-3xl overflow-hidden shadow-lg hover:shadow-xl hover:border-primary/20 transition-all duration-500 grid grid-cols-1 md:grid-cols-2">
            {/* Project Image */}
            <div className="h-64 md:h-auto overflow-hidden relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Project Content */}
            <div className="p-8 flex flex-col justify-between text-left">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 border border-border/50 text-xs font-semibold rounded-full bg-secondary/80 text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-extrabold mb-1 tracking-tight text-glow">
                  {project.title}
                </h3>
                <p className="inline-block text-xs font-semibold text-primary bg-primary/10 border border-primary/20 rounded-full px-3.5 py-1.5 mb-4 leading-snug">
                  Role-based system managing vehicle registration, licenses & insurance — Admin + Citizen workflows, end to end
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <a
                  href={project.git}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cosmic-button text-xs font-bold flex items-center gap-2"
                >
                  View on GitHub <Github size={15} />
                </a>
                <span className="relative group/tip">
                  <button
                    disabled
                    className="rounded-full py-2 px-6 text-xs font-bold flex items-center gap-2 border border-border text-muted-foreground cursor-not-allowed opacity-60 transition-all duration-300"
                  >
                    Live Demo <ExternalLink size={14} />
                  </button>
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 text-[11px] font-medium rounded-md bg-foreground text-background whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity duration-200">
                    Coming Soon
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Rajan-Shukla18"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
