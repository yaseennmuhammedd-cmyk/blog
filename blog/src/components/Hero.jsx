import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Circle,
} from "lucide-react";

export default function Hero() {
  const particles = Array.from({ length: 18 });

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[700px] items-center justify-center overflow-hidden bg-[#F8F6FF] px-5 py-28 md:px-10"
    >
      {/* Animated Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Gradient Background */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-200/40 via-pink-100/40 to-violet-200/40 blur-[100px]"
        />

        {/* Moving Orb 1 */}
        <motion.div
          animate={{
            x: [0, 180, -100, 0],
            y: [0, -100, 100, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[5%] top-[15%] h-48 w-48 rounded-full bg-[#BCA8FF]/40 blur-3xl"
        />

        {/* Moving Orb 2 */}
        <motion.div
          animate={{
            x: [0, -150, 100, 0],
            y: [0, 120, -80, 0],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[5%] top-[20%] h-64 w-64 rounded-full bg-pink-200/40 blur-3xl"
        />

        {/* Floating Particles */}
        {particles.map((_, index) => (
          <motion.div
            key={index}
            initial={{
              x: Math.random() * 1200,
              y: Math.random() * 700,
              opacity: 0,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.1, 0.8, 0.1],
              scale: [0.5, 1.3, 0.5],
            }}
            transition={{
              duration: 5 + (index % 5),
              repeat: Infinity,
              delay: index * 0.3,
              ease: "easeInOut",
            }}
            className="absolute h-2 w-2 rounded-full bg-[#7654D6]"
            style={{
              left: `${(index * 17) % 100}%`,
              top: `${(index * 23) % 100}%`,
            }}
          />
        ))}

        {/* Rotating Rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -left-24 top-1/3 h-64 w-64 rounded-full border border-[#7654D6]/20"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-20 bottom-10 h-80 w-80 rounded-full border border-pink-300/30"
        />

        {/* Floating Glass Circles */}
        {[1, 2, 3, 4].map((item) => (
          <motion.div
            key={item}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 15, -15, 0],
            }}
            transition={{
              duration: 5 + item,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full border border-white/80 bg-white/30 shadow-lg backdrop-blur-md"
            style={{
              width: `${35 + item * 15}px`,
              height: `${35 + item * 15}px`,
              left: `${10 + item * 19}%`,
              top: `${15 + item * 13}%`,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/60 px-5 py-3 shadow-lg backdrop-blur-xl"
        >
          <Sparkles className="text-[#7654D6]" size={18} />
          <span className="text-sm font-semibold text-[#7654D6]">
            WELCOME TO THE DAILY JOURNAL
          </span>
        </motion.div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#211B35] sm:text-5xl md:text-7xl">
          Stories worth reading.
          <br />
          <motion.span
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="bg-gradient-to-r from-[#7654D6] via-[#C084FC] to-[#7654D6] bg-[length:200%_auto] bg-clip-text text-transparent"
          >
            Ideas worth sharing.
          </motion.span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
          Explore fresh perspectives, discover meaningful ideas, and find
          inspiration in stories that make you think, learn, and grow.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <motion.a
            href="#blog"
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center justify-center gap-2 rounded-full bg-[#7654D6] px-8 py-4 font-semibold text-white shadow-xl shadow-purple-200"
          >
            Explore Articles
            <ArrowRight size={19} />
          </motion.a>

          <motion.a
            href="#about"
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center justify-center gap-2 rounded-full border border-purple-200 bg-white/70 px-8 py-4 font-semibold text-[#7654D6] backdrop-blur-md"
          >
            <BookOpen size={19} />
            Discover More
          </motion.a>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-16 grid max-w-xl grid-cols-3 gap-5 border-t border-purple-200 pt-8">
          {[
            ["100+", "Articles"],
            ["20K+", "Readers"],
            ["6", "Categories"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-2xl font-bold text-[#7654D6] md:text-3xl">
                {number}
              </h3>
              <p className="mt-2 text-xs text-gray-500 md:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}