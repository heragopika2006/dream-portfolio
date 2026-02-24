import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-8" />
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            I'm an ambitious pre-final year B.Tech student in Computer Science and Business Systems at
            <span className="text-foreground font-medium"> Panimalar Engineering College, Chennai</span>.
            With a strong foundation in Java, web technologies, and databases, I'm passionate about
            crafting intuitive digital experiences that solve real-world problems. I thrive in collaborative
            environments and constantly seek opportunities to grow as a developer.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: MapPin, label: "Location", value: "Chennai, Tamil Nadu" },
              { icon: GraduationCap, label: "Degree", value: "B.Tech CSBS — 8.6 CGPA" },
              { icon: Calendar, label: "Born", value: "April 7, 2006" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors">
                <Icon size={20} className="text-primary mb-2" />
                <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
                <p className="text-sm font-medium text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
