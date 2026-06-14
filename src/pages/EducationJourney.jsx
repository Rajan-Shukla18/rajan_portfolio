import { motion, useScroll, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Calendar, Award, RefreshCw } from "lucide-react";
import { useState } from "react";

const educationData = [
    {
        icon: "💻",
        level: "B.E. Computer Engineering",
        institution: "Datta Meghe College of Engineering, Navi Mumbai",
        year: "2024 – 2028 (Expected)",
        startYear: 2024,
        result: "CGPA: 8.45 / 10.0",
        description: "Building real products and engineering skills.",
        color: "blue",
        active: true,
        backTitle: "What I'm Learning",
        backTags: [
            "Data Structures", "DBMS", "Computer Networks",
            "OOP", "Operating Systems", "Web Dev", "Algorithms"
        ],
    },
    {
        icon: "📚",
        level: "HSC (12th Science)",
        institution: "Smt. Chandibai Himathmal Mansukhani College",
        year: "2024",
        startYear: 2024,
        result: "73.33%",
        description: "Built discipline and academic foundation.",
        color: "purple",
        active: false,
        backTitle: "Subjects Studied",
        backTags: [
            "Physics", "Chemistry", "Mathematics",
            "Computer Science", "English"
        ],
    },
    {
        icon: "🏫",
        level: "SSC (10th)",
        institution: "National English High School",
        year: "2022",
        startYear: 2022,
        result: "85.20%",
        description: "Where curiosity for computers began.",
        color: "gray",
        active: false,
        backTitle: "Foundation Built",
        backTags: [
            "Mathematics", "Science", "English",
            "Social Studies", "First computer class"
        ],
    },
];

const colorMap = {
    blue: {
        border: "border-blue-500",
        text: "text-blue-500",
        bg: "bg-blue-500",
        glow: "shadow-blue-500/30",
        badge: "bg-blue-500/20 text-blue-400 border-blue-500/30",
        tagBg: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    },
    purple: {
        border: "border-purple-500",
        text: "text-purple-500",
        bg: "bg-purple-500",
        glow: "shadow-purple-500/30",
        badge: "bg-purple-500/20 text-purple-400 border-purple-500/30",
        tagBg: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    },
    gray: {
        border: "border-gray-500",
        text: "text-gray-400",
        bg: "bg-gray-500",
        glow: "shadow-gray-500/20",
        badge: "bg-gray-500/20 text-gray-400 border-gray-500/30",
        tagBg: "bg-gray-500/10 text-gray-300 border-gray-500/20",
    },
};

const getTimeLabel = (active, startYear) => {
    const currentYear = new Date().getFullYear();
    if (active) {
        const yearNum = currentYear - startYear + 1;
        return `Currently • Year ${yearNum} of 4`;
    }
    const diff = currentYear - startYear;
    return `${diff} year${diff !== 1 ? "s" : ""} ago`;
};

const FlipCard = ({ item, index, colors }) => {
    const [flipped, setFlipped] = useState(false);
    const timeLabel = getTimeLabel(item.active, item.startYear);

    return (
        <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.3, ease: "easeOut" }}
            className="relative flex gap-8 mb-12 pl-20"
            style={{ perspective: "1200px" }}
        >
            {/* Timeline Dot */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: 0.4,
                    delay: index * 0.3 + 0.2,
                    type: "spring",
                    stiffness: 200,
                }}
                className={`absolute left-[26px] top-6 w-5 h-5 rounded-full
          ${colors.bg} border-4 border-[#0a0a0f] z-10
          ${item.active ? "shadow-lg shadow-blue-500/50" : ""}`}
            >
                {item.active && (
                    <motion.div
                        animate={{ scale: [1, 1.9, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-blue-500"
                    />
                )}
            </motion.div>

            {/* Flip Wrapper */}
            <div
                className="w-full cursor-pointer"
                onClick={() => setFlipped(!flipped)}
                style={{ minHeight: "200px" }}
            >
                <motion.div
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{
                        transformStyle: "preserve-3d",
                        position: "relative",
                        width: "100%",
                        minHeight: "200px",
                    }}
                >
                    {/* FRONT */}
                    <div
                        style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            position: "absolute",
                            inset: 0,
                        }}
                        className={`p-6 rounded-2xl border ${colors.border}
              bg-white/5 backdrop-blur-sm shadow-lg ${colors.glow}`}
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">{item.icon}</span>
                                <div>
                                    <h3 className={`text-lg font-bold ${colors.text}`}>
                                        {item.level}
                                    </h3>
                                    <p className="text-white font-medium text-sm mt-0.5">
                                        {item.institution}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1.5">
                                {item.active && (
                                    <span className={`text-xs px-3 py-1 rounded-full
                    border font-medium ${colors.badge}`}>
                                        Currently Studying
                                    </span>
                                )}
                                <span className="text-xs text-gray-500 italic">
                                    {timeLabel}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 mb-4">
                            <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                                <Calendar className="w-4 h-4 text-blue-400" />
                                {item.year}
                            </div>
                            <div className="flex items-center gap-1.5 text-sm">
                                <Award className="w-4 h-4 text-yellow-400" />
                                <span className={`font-semibold ${colors.text}`}>
                                    {item.result}
                                </span>
                            </div>
                        </div>

                        <p className="text-gray-500 text-sm italic border-t
              border-white/10 pt-3">
                            "{item.description}"
                        </p>

                        <div className="flex items-center justify-end gap-1.5
              text-xs text-gray-600 mt-3">
                            <RefreshCw className="w-3 h-3" />
                            <span>tap to flip</span>
                        </div>
                    </div>

                    {/* BACK */}
                    <div
                        style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                            position: "absolute",
                            inset: 0,
                        }}
                        className={`p-6 rounded-2xl border ${colors.border}
              bg-white/5 backdrop-blur-sm shadow-lg ${colors.glow}`}
                    >
                        <h4 className={`text-base font-bold ${colors.text} mb-4`}>
                            {item.backTitle}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {item.backTags.map((tag, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{
                                        opacity: flipped ? 1 : 0,
                                        scale: flipped ? 1 : 0.8,
                                    }}
                                    transition={{ delay: i * 0.07 }}
                                    className={`text-xs px-3 py-1.5 rounded-full border
                    ${colors.tagBg} font-medium`}
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </div>
                        <div className="flex items-center justify-end gap-1.5
              text-xs text-gray-600 mt-4">
                            <RefreshCw className="w-3 h-3" />
                            <span>tap to flip back</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default function EducationJourney() {
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
    });

    const handleSeeProjects = () => {
        navigate("/");
        setTimeout(() => {
            document.getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
        }, 150);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white px-6 py-12">

            {/* Reading Progress Bar */}
            <motion.div
                style={{ scaleX, transformOrigin: "left" }}
                className="fixed top-0 left-0 right-0 h-[3px] z-50
          bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            />

            {/* Fixed Back Button */}
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => navigate("/")}
                className="fixed top-5 left-5 z-40 flex items-center gap-2
          text-gray-400 hover:text-white text-sm transition-colors
          duration-200 group bg-white/5 backdrop-blur-sm px-4 py-2
          rounded-full border border-white/10 hover:border-white/20"
            >
                <span className="group-hover:-translate-x-1
          transition-transform duration-200">←</span>
                Back to Home
            </motion.button>

            {/* Page Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16 mt-14"
            >
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    My Education{" "}
                    <span className="text-blue-500">Journey</span>
                </h1>
                <p className="text-gray-400 text-lg">
                    Every step that brought me here.
                </p>
            </motion.div>

            {/* Timeline */}
            <div className="max-w-3xl mx-auto relative">
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "100%" }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                    className="absolute left-8 top-0 w-0.5
            bg-gradient-to-b from-blue-500 via-purple-500 to-gray-500"
                />
                {educationData.map((item, index) => (
                    <FlipCard
                        key={index}
                        item={item}
                        index={index}
                        colors={colorMap[item.color]}
                    />
                ))}
            </div>

            {/* ── Chapter Cards Narrative ── */}
            <div className="max-w-4xl mx-auto mt-16 mb-8 px-2">

                {/* Section label */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center text-xs uppercase tracking-[0.3em]
            text-gray-600 mb-10 font-medium"
                >
                    The Story So Far
                </motion.p>

                {/* 3 Chapter Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">

                    {/* Connecting line — desktop only */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
                        style={{ transformOrigin: "left" }}
                        className="hidden md:block absolute top-[44px] left-[33%]
              right-[33%] h-[1px] bg-gradient-to-r from-blue-500/40
              via-purple-500/40 to-blue-500/40 z-0"
                    />

                    {[
                        {
                            chapter: "01",
                            keyword: "CURIOSITY",
                            keyColor: "text-blue-400",
                            glowColor: "shadow-blue-500/20",
                            borderColor: "border-blue-500/20 hover:border-blue-500/50",
                            line1: "SSC built the curiosity.",
                            line2: "HSC turned it into direction.",
                            icon: "🏫",
                            dividerColor: "bg-blue-500/40",
                        },
                        {
                            chapter: "02",
                            keyword: "PURPOSE",
                            keyColor: "text-purple-400",
                            glowColor: "shadow-purple-500/20",
                            borderColor: "border-purple-500/20 hover:border-purple-500/50",
                            line1: "HSC gave the foundation.",
                            line2: "Engineering gave it purpose.",
                            icon: "📚",
                            dividerColor: "bg-purple-500/40",
                        },
                        {
                            chapter: "03",
                            keyword: "BUILDING",
                            keyColor: "text-emerald-400",
                            glowColor: "shadow-emerald-500/20",
                            borderColor: "border-emerald-500/20 hover:border-emerald-500/50",
                            line1: "Now building real things.",
                            line2: "One project at a time.",
                            icon: "💻",
                            dividerColor: "bg-emerald-500/40",
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.2,
                                ease: "easeOut",
                            }}
                            whileHover={{ y: -6 }}
                            className={`relative z-10 p-6 rounded-2xl border
                ${item.borderColor} bg-white/[0.03] backdrop-blur-sm
                shadow-lg ${item.glowColor} transition-all duration-300
                cursor-default`}
                        >
                            {/* Chapter number + icon */}
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs text-gray-600 font-mono
                  tracking-widest">
                                    CHAPTER {item.chapter}
                                </span>
                                <span className="text-xl">{item.icon}</span>
                            </div>

                            {/* Big keyword */}
                            <motion.h3
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.2 + 0.3,
                                }}
                                className={`text-2xl font-black tracking-tight mb-4
                  ${item.keyColor}`}
                            >
                                {item.keyword}
                            </motion.h3>

                            {/* Divider */}
                            <div className={`w-8 h-[2px] mb-4 rounded-full
                ${item.dividerColor}`}
                            />

                            {/* Lines */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.line1}
                            </p>
                            <p className="text-gray-500 text-sm leading-relaxed mt-1">
                                {item.line2}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-center mt-14 pb-8"
                >
                    <button
                        onClick={handleSeeProjects}
                        className="px-8 py-3 rounded-full bg-blue-500 hover:bg-blue-600
              text-white font-medium text-sm transition-all duration-300
              hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
                    >
                        See My Projects →
                    </button>
                </motion.div>
            </div>

        </div>
    );
}