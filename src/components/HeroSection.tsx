import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";

const HeroSection = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center section-padding pt-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-widest uppercase">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
            Heragopika<span className="gradient-text">.R</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 leading-relaxed">
            Aspiring <span className="text-primary font-semibold">Web Developer</span> &amp; B.Tech CSBS Student passionate about building beautiful digital experiences.
          </p>
          <div className="flex gap-4 mb-8">
            <a
              href="https://www.linkedin.com/in/heragopika-r"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:heragopika2006@gmail.com"
              className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Github size={20} />
            </a>
          </div>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Scroll to explore <ArrowDown size={16} className="animate-bounce" />
          </button>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden gradient-border glow-md animate-float">
              <img
                src={profileImg}
                alt="Heragopika R"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
