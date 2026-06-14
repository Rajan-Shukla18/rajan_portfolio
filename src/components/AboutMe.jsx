import { motion } from "framer-motion";

export const AboutMe = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    About <span className="text-primary">Me</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex justify-center"
                    >
                        <img
                            className="w-56 h-56 md:w-80 md:h-80 rounded-full object-cover
                ring-2 ring-primary/20"
                            src="/Images/rajan_photo.jpg"
                            alt="Rajan Shukla"
                        />
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="space-y-6 text-left"
                    >
                        <h3 className="text-xl font-bold text-gradient">
                            Full Stack Developer in Progress
                        </h3>

                        <div className="bg-card border border-border p-4 rounded-xl shadow-xs">
                            <p className="text-foreground font-medium flex items-start gap-2">
                                <span>🎓</span>
                                <span>
                                    Currently in my 3rd year of B.E. (Computer Engineering)
                                    at Datta Meghe College of Engineering, Navi Mumbai.
                                </span>
                            </p>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                            With hands-on experience in full-stack web development, I build
                            fast, responsive, and functional web applications using React.js,
                            Node.js, and Express.js.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            I've built complete applications with role-based systems, REST APIs,
                            and relational databases — handling everything from backend logic
                            to clean, animated frontends. I care more about why something is
                            built than just how. My goal is to write clean, maintainable code
                            and eventually ship products that actually matter.
                        </p>

                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-3 pt-2">
                            {[
                                { number: "1", label: "Project" },
                                { number: "8.45", label: "CGPA" },
                                { number: "3+", label: "Technologies" },
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className="text-center p-3 rounded-xl border border-border
                    bg-card/50"
                                >
                                    <div className="text-xl font-bold text-primary">
                                        {stat.number}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-0.5">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-start">
                            <a href="#contact" className="cosmic-button text-center">
                                Get In Touch
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};


