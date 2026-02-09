"use client";
import React, { useRef, memo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Heart,
  Star,
  Music,
  Mail,
  Instagram,
  Twitter,
  Sparkles,
  Moon,
  Flower2,
  Code2,
  Palette,
  TrendingUp,
  Users,
  Linkedin,
  Send,
} from "lucide-react";
import { GrainOverlay } from "../components/GrainOverlay";
import { ProjectCard } from "../components/ProjectCard";
import { StickerBadge } from "../components/StickerBadge";
import Image from "next/image";
export function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const projects = [
    {
      title: "Social Media Growth",
      description:
        "Instagram & TikTok strategy that increased brand awareness and community engagement.",
      date: "2024",
      imageGradient: "bg-gradient-to-br from-pink-300 to-purple-400",
      rotation: -2,
    },
    {
      title: "Content Creation",
      description:
        "Engaging Reels and TikTok videos with consistent brand styling and storytelling.",
      date: "2024",
      imageGradient: "bg-gradient-to-tr from-rose-300 to-orange-300",
      rotation: 3,
    },
    {
      title: "Ad Campaigns",
      description:
        "Managed paid advertising to optimize reach, conversions, and ROI.",
      date: "2024",
      imageGradient: "bg-gradient-to-bl from-indigo-300 to-blue-400",
      rotation: -1,
    },
    {
      title: "Web UI Projects",
      description:
        "Responsive web layouts with clean markup and modern design principles.",
      date: "2023",
      imageGradient: "bg-gradient-to-t from-teal-300 to-cyan-400",
      rotation: 2,
    },
    {
      title: "Visual Design",
      description:
        "Brand-oriented graphics and presentation design using Canva.",
      date: "2024",
      imageGradient: "bg-gradient-to-br from-amber-200 to-yellow-300",
      rotation: -3,
    },
    {
      title: "Community Building",
      description:
        "Direct engagement with followers to strengthen client relationships and loyalty.",
      date: "2024",
      imageGradient: "bg-gradient-to-tr from-emerald-300 to-green-400",
      rotation: 1,
    },
  ];
  const skills = [
    {
      category: "Technical",
      icon: Code2,
      items: [
        "HTML, CSS, JavaScript",
        "C++ fundamentals",
        "SQL basics",
        "Responsive layouts",
      ],
      color: "dusty-pink",
    },
    {
      category: "Design",
      icon: Palette,
      items: [
        "Visual content (Canva)",
        "Presentation design",
        "Social media visuals",
        "Brand styling",
      ],
      color: "lavender",
    },
    {
      category: "Social Media",
      icon: TrendingUp,
      items: [
        "Strategy & planning",
        "Instagram, Reels, TikTok",
        "Analytics optimization",
        "Paid advertising",
      ],
      color: "sage",
    },
    {
      category: "Soft Skills",
      icon: Users,
      items: [
        "Communication",
        "Teamwork & leadership",
        "Problem-solving",
        "High responsibility",
      ],
      color: "dusty-pink",
    },
  ];
  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-cream overflow-hidden selection:bg-dusty-pink selection:text-ink"
    >
      <GrainOverlay />

      {/* Decorative Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          style={{
            y: y1,
            x: -50,
          }}
          className="absolute top-20 left-[10%] text-dusty-pink opacity-60"
        >
          <Star className="w-12 h-12 fill-current animate-float" />
        </motion.div>
        <motion.div
          style={{
            y: y2,
            rotate,
          }}
          className="absolute top-40 right-[15%] text-lavender opacity-60"
        >
          <Heart className="w-16 h-16 fill-current animate-float-delayed" />
        </motion.div>
        <motion.div
          style={{
            y: y1,
          }}
          className="absolute bottom-1/3 left-[5%] text-lavender opacity-50"
        >
          <Flower2 className="w-16 h-16 fill-current animate-float" />
        </motion.div>
        <motion.div
          style={{
            y: y2,
          }}
          className="absolute bottom-20 right-[10%] text-dusty-pink opacity-60"
        >
          <Moon className="w-14 h-14 fill-current animate-float-delayed" />
        </motion.div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center py-20">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="relative"
          >
            <h1 className="font-gothic text-6xl md:text-8xl lg:text-9xl text-ink mb-4 tracking-wider relative z-10">
              MARY<span className="text-dusty-pink-dark">STELMACH</span>
            </h1>
            <motion.div
              className="absolute -top-10 -right-10 text-lavender opacity-80"
              animate={{
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >
              <Sparkles className="w-16 h-16" />
            </motion.div>
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.5,
              duration: 0.8,
            }}
            className="font-hand text-3xl md:text-5xl text-gray-600 -rotate-2 mb-12"
          >
            SMM Specialist & Junior Web Developer
          </motion.p>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.7,
              duration: 0.8,
            }}
            className="font-mono text-base md:text-lg text-gray-600 max-w-2xl mb-12"
          >
            Creating engaging digital experiences by combining social media
            strategy, visual design, and web development fundamentals.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1,
              duration: 1,
            }}
            className="flex gap-4 items-center"
          ></motion.div>
        </section>

        {/* About Section */}
        <section className="py-20 md:py-32 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{
                opacity: 0,
                x: -50,
                rotate: -5,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotate: -3,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="relative bg-white p-4 pb-16 shadow-xl max-w-md mx-auto md:mx-0 transform rotate-[-3deg]"
            >
              <div className="aspect-[3/4] bg-gradient-to-br from-dusty-pink/30 to-lavender/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-gothic text-5xl text-white/50 text-center px-4">
                    <Image
                      src="/maria-stelmach-portfolio-photo.jpg"
                      alt="Maria Stelmach portfolio photo"
                      fill
                      className="object-cover"
                      priority
                    />
                  </span>
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <p className="font-hand text-2xl text-ink">
                  building online presence
                </p>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-dusty-pink rounded-full opacity-80 mix-blend-multiply" />
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: 50,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="space-y-6 md:pl-10"
            >
              <h2 className="font-gothic text-5xl md:text-6xl text-ink mb-6">
                ABOUT <span className="text-lavender">ME</span>
              </h2>
              <div className="font-mono text-base md:text-lg leading-relaxed space-y-4 text-gray-700 bg-white/50 p-6 rounded-lg backdrop-blur-sm border border-white">
                <p>
                  I am a third-year Digital Technologies student with a strong
                  interest in programming, design, and digital communication.
                </p>
                <p>
                  My background combines technical foundations in web
                  development with hands-on experience in social media
                  management and content creation.
                </p>
                <p>
                  I approach every project with responsibility, creativity, and
                  a problem-solving mindset. I enjoy working both independently
                  and in teams, learning new tools, and turning ideas into
                  practical digital solutions.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-block px-3 py-1 bg-dusty-pink/30 rounded-full font-mono text-xs border border-dusty-pink">
                  #webdev
                </span>
                <span className="inline-block px-3 py-1 bg-lavender/30 rounded-full font-mono text-xs border border-lavender">
                  #socialmedia
                </span>
                <span className="inline-block px-3 py-1 bg-sage/30 rounded-full font-mono text-xs border border-sage">
                  #design
                </span>
                <span className="inline-block px-3 py-1 bg-dusty-pink/30 rounded-full font-mono text-xs border border-dusty-pink">
                  #marketing
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 md:py-32">
          <div className="text-center mb-16">
            <motion.h2
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="font-gothic text-6xl md:text-7xl text-ink inline-block relative"
            >
              SKILLS
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-lavender/50 transform rotate-1"></span>
            </motion.h2>
            <p className="font-hand text-2xl mt-4 text-gray-500">
              what I bring to the table
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const colorClasses = {
                "dusty-pink":
                  "bg-dusty-pink/20 border-dusty-pink text-dusty-pink-dark",
                lavender: "bg-lavender/20 border-lavender text-purple-700",
                sage: "bg-sage/20 border-sage text-green-700",
              };
              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                  }}
                  className="bg-white/60 backdrop-blur-sm p-6 rounded-lg border-2 border-white shadow-md"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-3 rounded-full ${colorClasses[skill.color as keyof typeof colorClasses]}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-gothic text-2xl text-ink">
                      {skill.category}
                    </h3>
                  </div>
                  <ul className="space-y-2 font-mono text-sm text-gray-700">
                    {skill.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-dusty-pink-dark mt-1">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Projects Grid */}
        {/* <section className="py-20 md:py-32">
          <div className="text-center mb-20">
            <motion.h2
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="font-gothic text-6xl md:text-7xl text-ink inline-block relative"
            >
              SELECTED WORKS
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-dusty-pink/50 transform -rotate-1"></span>
            </motion.h2>
            <p className="font-hand text-2xl mt-4 text-gray-500">
              projects & experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 px-4">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </section> */}

        {/* Contact / Sticker Section */}
        <section className="py-20 md:py-40 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <span className="font-gothic text-[20vw] leading-none text-ink">
              CONTACT
            </span>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            className="relative z-10"
          >
            <h2 className="font-hand text-4xl md:text-5xl mb-6 transform -rotate-2">
              Let's create something <br />
              <span className="text-dusty-pink-dark font-bold text-5xl md:text-6xl">
                meaningful together
              </span>
            </h2>
            <p className="font-mono text-base text-gray-600 mb-12 max-w-2xl mx-auto">
              Open to collaboration, internships, and junior-level opportunities
              in digital marketing, web development, or creative projects.
            </p>

            <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-3xl mx-auto">
              <StickerBadge
                icon={Mail}
                label="Email"
                href="mailto:mary@example.com"
                color="pink"
                rotation={-5}
                delay={0.1}
              />
              <StickerBadge
                icon={Instagram}
                label="Insta"
                href="#"
                color="lavender"
                rotation={5}
                delay={0.2}
              />
              <StickerBadge
                icon={Linkedin}
                label="LinkedIn"
                href="#"
                color="sage"
                rotation={-3}
                delay={0.3}
              />
              <StickerBadge
                icon={Send}
                label="Telegram"
                href="https://t.me/mstlmh"
                color="pink"
                rotation={8}
                delay={0.4}
              />
            </div>

            <footer className="mt-24 font-mono text-xs text-gray-400">
              <p>© Mary Stelmach. All rights reserved.</p>
              <p className="mt-2">Built with creativity & code.</p>
            </footer>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
