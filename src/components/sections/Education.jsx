import { useNavigate } from "react-router-dom";
import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar, Award } from "lucide-react";

const educationData = [
  {
    level: "B.E. Computer Engineering",
    institution: "Datta Meghe College of Engineering, Navi Mumbai",
    type: "College",
    year: "2024 – 2028 (Expected)",
    result: "CGPA: 8.45 / 10.0",
    dotColor: "blue",
    active: true,
  },
  {
    level: "HSC (12th Science)",
    institution: "Smt. Chandibai Himathmal Mansukhani College",
    type: "College",
    year: "2024",
    result: "73%",
    dotColor: "purple",
    active: false,
  },
  {
    level: "SSC (10th)",
    institution: "National English High School",
    type: "School",
    year: "2022",
    result: "85%",
    dotColor: "gray",
    active: false,
  },
];

const dotStyles = {
  blue: {
    bg: "bg-blue-500",
    shadow: "shadow-[0_0_15px_rgba(59,130,246,0.8)]",
    ping: "bg-blue-400",
  },
  purple: {
    bg: "bg-purple-500",
    shadow: "shadow-[0_0_12px_rgba(168,85,247,0.6)]",
    ping: null,
  },
  gray: {
    bg: "bg-gray-400 dark:bg-gray-600",
    shadow: "shadow-[0_0_8px_rgba(156,163,175,0.4)]",
    ping: null,
  },
};

export const Education = () => {
  const navigate = useNavigate();
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            An overview of my academic background, milestones, and achievements.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto pl-2 sm:pl-0">
          {/* Vertical Timeline Gradient Line */}
          <div className="absolute left-2 sm:left-4 top-4 bottom-4 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-gray-300 dark:to-gray-700" />

          {/* Timeline Items */}
          <div className="space-y-10">
            {educationData.map((item, idx) => {
              const styles = dotStyles[item.dotColor];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" }}
                  className="relative pl-8 sm:pl-12 group text-left"
                >
                  {/* Indicator Dot */}
                  <div className="absolute left-2 sm:left-4 -translate-x-1/2 top-6 z-10 flex h-4 w-4 items-center justify-center">
                    {item.active && styles.ping && (
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${styles.ping}`} />
                    )}
                    <span className={`relative inline-flex rounded-full h-4 w-4 ${styles.bg} ${styles.shadow}`} />
                  </div>

                  {/* Card Content */}
                  <motion.div
                    whileHover={{
                      y: -4,
                      boxShadow: "0 10px 30px rgba(0,0,0,0.06), 0 0 0 1px hsl(var(--primary) / 0.1)",
                    }}
                    className="bg-card/50 backdrop-blur-xs border border-border p-6 rounded-2xl shadow-xs transition-all duration-300 hover:border-primary/20"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2 md:mb-0">
                          {item.type === "College" ? (
                            <GraduationCap className="h-3.5 w-3.5" />
                          ) : (
                            <BookOpen className="h-3.5 w-3.5" />
                          )}
                          {item.level}
                        </span>
                        <h3 className="text-xl font-bold text-foreground mt-1 tracking-tight">
                          {item.institution}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground font-medium shrink-0">
                        <Calendar className="h-4 w-4 text-primary/75" />
                        <span>{item.year}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-secondary/35 px-4 py-2.5 rounded-xl border border-border/40 w-fit">
                      <Award className="h-4 w-4 text-yellow-500 dark:text-yellow-400" />
                      <span className="font-semibold text-foreground">{item.result}</span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* View Full Journey Outlined Button */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <button
            onClick={() => navigate("/education-journey")}
            className="inline-flex items-center gap-2 px-8 py-3 
               rounded-full border-2 border-primary text-primary 
               hover:bg-primary hover:text-white font-medium 
               text-sm transition-all duration-300 
               hover:scale-105 hover:shadow-lg 
               hover:shadow-primary/30"
          >
            View Full Journey
            <span className="transition-transform duration-300 
                     group-hover:translate-x-1">→</span>
          </button>
        </motion.div>



      </div>
    </section>
  );
};
