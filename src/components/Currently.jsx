import { GraduationCap, Briefcase, Cpu, BookOpen } from "lucide-react";

const currentItems = [
  {
    icon: GraduationCap,
    text: "3rd year @ Datta Meghe College of Engineering, Navi Mumbai",
    description: "Pursuing Bachelor of Engineering (B.E.) in Computer Engineering."
  },
  {
    icon: Cpu,
    text: "Building projects to sharpen full-stack skills",
    description: "Developing end-to-end applications with role-based access control, relational databases, and modern backends."
  },
  {
    icon: Briefcase,
    text: "Open to internship opportunities",
    description: "Looking for full-stack developer, software engineer, or backend developer roles to deliver real value."
  },
  {
    icon: BookOpen,
    text: "Learning system design & database optimization",
    description: "Diving deeper into API scalability, architecture patterns, query performance, and clean code principles."
  }
];

export const Currently = () => {
  return (
    <section id="currently" className="py-24 px-4 relative bg-secondary/30">
      <div data-aos="fade-up" className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Current <span className="text-primary">Status</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here is a quick snapshot of what I am currently working on, studying, and focusing on right now.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {currentItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="flex gap-4 p-6 bg-card border border-border rounded-2xl shadow-xs transition-all duration-300 hover:shadow-md hover:border-primary/20 group card-hover text-left"
              >
                <div className="p-3 h-fit rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base md:text-lg text-foreground mb-1 flex items-center gap-2">
                    {item.text === "Open to internship opportunities" && (
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                      </span>
                    )}
                    <span>{item.text}</span>
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
