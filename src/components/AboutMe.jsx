import { motion } from "framer-motion";
import { Mail } from "lucide-react";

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
                        className="flex justify-center items-center"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">

                            {/* Gradient backdrop blob */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 180, 360],
                                }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 rounded-full opacity-20 blur-3xl"
                                style={{
                                    background: "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)",
                                }}
                            />

                            {/* Outer orbit ring 1 */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 rounded-full border border-primary/15"
                            >
                                {/* Orbiting dot */}
                                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
                            </motion.div>

                            {/* Outer orbit ring 2 (counter-rotate) */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-4 rounded-full border border-dashed border-primary/10"
                            >
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
                            </motion.div>

                            {/* Floating tech badges */}
                            {[
                                { label: "React", x: "-10%", y: "10%", delay: 0 },
                                { label: "Node.js", x: "85%", y: "15%", delay: 0.5 },
                                { label: "MySQL", x: "90%", y: "75%", delay: 1 },
                                { label: "Express", x: "-5%", y: "80%", delay: 1.5 },
                            ].map((badge, i) => (
                                <motion.div
                                    key={badge.label}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.8 + badge.delay * 0.3 }}
                                    className="absolute z-20"
                                    style={{ left: badge.x, top: badge.y }}
                                >
                                    <motion.div
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: badge.delay }}
                                        className="px-3 py-1.5 rounded-full text-xs font-semibold bg-card/90 border border-border backdrop-blur-sm shadow-lg text-foreground whitespace-nowrap"
                                    >
                                        {badge.label}
                                    </motion.div>
                                </motion.div>
                            ))}

                            {/* Photo container with float + glow */}
                            <motion.div
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10"
                            >
                                {/* Gradient border ring */}
                                <div className="rounded-full p-1" style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)" }}>
                                    <motion.div
                                        animate={{
                                            boxShadow: [
                                                "0 0 20px rgba(99,102,241,0.3), inset 0 0 20px rgba(99,102,241,0.05)",
                                                "0 0 40px rgba(99,102,241,0.6), inset 0 0 30px rgba(99,102,241,0.1)",
                                                "0 0 20px rgba(99,102,241,0.3), inset 0 0 20px rgba(99,102,241,0.05)",
                                            ],
                                        }}
                                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                                        className="rounded-full"
                                    >
                                        <img
                                            className="w-52 h-52 md:w-72 md:h-72 rounded-full object-cover"
                                            src="/Images/rajan_photo.jpg"
                                            alt="Rajan Shukla"
                                        />
                                    </motion.div>
                                </div>

                                {/* Status badge */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 1.2, type: "spring", bounce: 0.5 }}
                                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20"
                                >
                                    <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-card/95 border border-border backdrop-blur-sm shadow-lg">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-xs font-medium text-foreground whitespace-nowrap">Open to Work</span>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Decorative corner dots */}
                            <span className="absolute top-2 right-8 w-1.5 h-1.5 rounded-full bg-primary/30" />
                            <span className="absolute bottom-6 left-6 w-1 h-1 rounded-full bg-violet-400/40" />
                            <span className="absolute top-12 left-4 w-1 h-1 rounded-full bg-pink-400/30" />
                        </div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.15,
                                    delayChildren: 0.2
                                }
                            }
                        }}
                        className="space-y-6 text-left"
                    >
                        <motion.h3 
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                            }}
                            className="text-xl font-bold text-gradient"
                        >
                            Full Stack Developer in Progress
                        </motion.h3>

                        <motion.div 
                            variants={{
                                hidden: { opacity: 0, scale: 0.95 },
                                visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
                            }}
                            className="bg-card border border-border p-4 rounded-xl shadow-xs"
                        >
                            <p className="text-foreground font-medium flex items-start gap-2">
                                <span>🎓</span>
                                <span>
                                    Currently in my 3rd year of B.E. (Computer Engineering)
                                    at Datta Meghe College of Engineering, Navi Mumbai.
                                </span>
                            </p>
                        </motion.div>

                        <motion.p 
                            variants={{
                                hidden: { opacity: 0, y: 15 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            className="text-muted-foreground leading-relaxed"
                        >
                            I enjoy building things that solve real problems.
                        </motion.p>

                        <motion.p 
                            variants={{
                                hidden: { opacity: 0, y: 15 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            className="text-muted-foreground leading-relaxed"
                        >
                            Over time, project development has taught me that good software is not just about technology—it's about understanding a problem well enough to create a useful solution.
                        </motion.p>

                        <motion.h3 
                            variants={{
                                hidden: { opacity: 0, x: -20 },
                                visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                            }}
                            className="text-xl font-bold text-gradient pt-2"
                        >
                            Beyond the Code
                        </motion.h3>

                        <motion.p 
                            variants={{
                                hidden: { opacity: 0, y: 15 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            className="text-muted-foreground leading-relaxed"
                        >
                            Whether I'm working on the frontend, backend, or database, I like understanding how everything connects together. Every project challenges me to learn something new, think differently, and improve the way I build.
                        </motion.p>

                        <motion.p 
                            variants={{
                                hidden: { opacity: 0, y: 15 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            className="text-muted-foreground leading-relaxed"
                        >
                            That's what keeps me interested in development: there is always something new to figure out.
                        </motion.p>

                        {/* Stats Row */}
                        <motion.div 
                            variants={{
                                hidden: { opacity: 0 },
                                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                            }}
                            className="grid grid-cols-3 gap-3 pt-2"
                        >
                            {[
                                { number: "1", label: "Project" },
                                { number: "8.45", label: "CGPA" },
                                { number: "3+", label: "Technologies" },
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.8 },
                                        visible: { opacity: 1, scale: 1, transition: { duration: 0.4, type: "spring", bounce: 0.4 } }
                                    }}
                                    className="text-center p-3 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-colors"
                                >
                                    <div className="text-xl font-bold text-primary">
                                        {stat.number}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-0.5">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div 
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: 0.4 } }
                            }}
                            className="flex flex-col sm:flex-row gap-4 pt-4 justify-start"
                        >
                            <motion.a 
                              href="https://mail.google.com/mail/?view=cm&fs=1&to=rajanshukla88503@gmail.com&su=Internship%20Opportunity%20%7C%20Rajan%20Shukla&body=Hi%20Rajan%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity%20with%20you.%0A%0ARegards%2C"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-medium tracking-wide text-primary transition-all duration-500 ease-in-out rounded-full border border-primary/40 overflow-hidden shadow-sm"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                                {/* Animated liquid background */}
                                <span className="absolute inset-0 w-full h-full -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0 rounded-full" />
                                
                                {/* Shimmer sweep effect */}
                                <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />

                                <Mail className="w-4 h-4 relative z-10 transition-colors duration-300 group-hover:text-primary-foreground group-hover:scale-110" />
                                <span className="relative z-10 transition-colors duration-300 group-hover:text-primary-foreground">Get In Touch</span>
                            </motion.a>

                            {/* Added an extra "pro" button */}
                            <motion.a
                              href="#projects"
                              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-medium tracking-wide text-foreground transition-all duration-500 ease-in-out rounded-full border border-border overflow-hidden hover:border-primary/50 bg-card hover:bg-card/80 shadow-sm"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="relative z-10 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    View Projects
                                </span>
                            </motion.a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};


