import { motion } from "framer-motion";
import { Award, BookOpen, Briefcase } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="section-padding bg-card/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-10" />

          {/* Education */}
          <div className="space-y-4 mb-10">
            {[
              { degree: "B.Tech — Computer Science & Business Systems", school: "Panimalar Engineering College", detail: "3rd Year • CGPA: 8.6 / 10" },
              { degree: "Higher Secondary (Class XII)", school: "Ashok Mission Matric HSS, Krishnagiri", detail: "Above 80%" },
              { degree: "Secondary (Class X)", school: "Ashok Mission Matric HSS, Krishnagiri", detail: "Above 85%" },
            ].map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex gap-4 p-5 rounded-xl bg-background border border-border"
              >
                <BookOpen size={20} className="text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">{e.degree}</h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="text-xs text-primary font-mono mt-1">{e.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Internship */}
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Briefcase size={18} className="text-primary" /> Internship
          </h3>
          <div className="p-5 rounded-xl bg-background border border-border mb-10">
            <h4 className="font-semibold text-foreground">Test Yantra — Web Technologies Intern</h4>
            <p className="text-sm text-muted-foreground">Bangalore • 1 Month</p>
            <p className="text-sm text-muted-foreground mt-2">
              Hands-on experience with HTML, CSS, JavaScript, and MySQL, building responsive web pages.
            </p>
          </div>

          {/* Certifications */}
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Award size={18} className="text-primary" /> Certifications
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: "Oracle Cloud Infrastructure", subtitle: "Foundations Associate • 2025" },
              { name: "NPTEL — Java Programming", subtitle: "Score: 90% • 2025" },
              { name: "AWS Cloud Support Associate", subtitle: "2025" },
            ].map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="p-4 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors"
              >
                <Award size={18} className="text-primary mb-2" />
                <p className="text-sm font-medium text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
