import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6 mx-auto" />
          <p className="text-muted-foreground mb-10">
            I'm always open to new opportunities and collaborations. Let's connect!
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            {[
              { icon: Mail, label: "heragopika2006@gmail.com", href: "mailto:heragopika2006@gmail.com" },
              { icon: Phone, label: "+91 9361718601", href: "tel:+919361718601" },
              { icon: MapPin, label: "Chennai, Tamil Nadu", href: "#" },
              { icon: Linkedin, label: "LinkedIn Profile", href: "https://www.linkedin.com/in/heragopika-r" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors text-left"
              >
                <Icon size={18} className="text-primary shrink-0" />
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">{label}</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          © 2025 Heragopika R. Built with passion & code.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
