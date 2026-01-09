import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
interface ProjectCardProps {
  title: string;
  description: string;
  date: string;
  imageGradient: string;
  rotation?: number;
  index: number;
}
export function ProjectCard({
  title,
  description,
  date,
  imageGradient,
  rotation = 0,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
        rotate: 0,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: rotation,
      }}
      viewport={{
        once: true,
        margin: "-50px",
      }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        type: "spring",
      }}
      whileHover={{
        scale: 1.02,
        rotate: 0,
        zIndex: 10,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 20,
        },
      }}
      className="group relative bg-paper-white p-3 pb-12 shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-sm mx-auto"
      style={{
        transformOrigin: "center center",
      }}
    >
      {/* Tape Effect */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/40 backdrop-blur-sm shadow-sm rotate-1 z-20 border-l border-r border-white/60" />

      {/* Image Area */}
      <div
        className={`aspect-[4/5] w-full overflow-hidden mb-4 relative ${imageGradient}`}
      >
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-sepia-20 mix-blend-soft-light" />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-ink/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-cream">
          <p className="font-mono text-sm mb-4">{description}</p>
          <button className="flex items-center gap-2 font-hand text-2xl border-b border-cream pb-1 hover:text-dusty-pink hover:border-dusty-pink transition-colors">
            View Project <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Caption Area */}
      <div className="flex justify-between items-end px-2">
        <h3 className="font-hand text-3xl font-bold text-ink transform -rotate-1 group-hover:rotate-0 transition-transform">
          {title}
        </h3>
        <span className="font-mono text-xs text-gray-500 mb-1">{date}</span>
      </div>
    </motion.div>
  );
}
