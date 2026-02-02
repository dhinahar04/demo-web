import { motion } from "framer-motion";
import { CheckCircle, Users, Target, Lightbulb } from "lucide-react";
import aboutGraphic from "@/assets/about-graphic.jpg";

const features = [
  "Agile Development Methodology",
  "24/7 Client Support",
  "Transparent Communication",
  "On-Time Delivery",
];

const values = [
  {
    icon: Users,
    title: "Team Excellence",
    description: "A dedicated team of 50+ experts across design, development, and strategy.",
  },
  {
    icon: Target,
    title: "Result-Driven",
    description: "We focus on measurable outcomes that directly impact your business growth.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "Constantly exploring new technologies to keep you ahead of the curve.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 mb-6">
              Pioneering Digital
              <br />
              <span className="gradient-text">Transformation</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Since 2012, we've been at the forefront of digital innovation,
              helping businesses across the globe reimagine their digital
              presence. Our approach combines strategic thinking with technical
              excellence to deliver solutions that truly matter.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats Bar */}
            <div className="glass-card p-6 flex items-center justify-around">
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-primary">50+</div>
                <div className="text-xs text-muted-foreground mt-1">Team Members</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-primary">15+</div>
                <div className="text-xs text-muted-foreground mt-1">Countries</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-primary">$50M+</div>
                <div className="text-xs text-muted-foreground mt-1">Revenue Generated</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Image + Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* About Graphic */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl overflow-hidden"
            >
              <img
                src={aboutGraphic}
                alt="Innovation and technology concept"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm text-foreground/80">
                  Connecting ideas through innovative technology
                </p>
              </div>
            </motion.div>

            {/* Values Cards */}
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ x: 10 }}
                className="glass-card p-6 flex gap-5 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
