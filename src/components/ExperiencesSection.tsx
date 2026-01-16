import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Compass, Heart, Utensils } from "lucide-react";
import adventureImage from "@/assets/experience-adventure.jpg";
import wellnessImage from "@/assets/experience-wellness.jpg";
import culinaryImage from "@/assets/experience-culinary.jpg";

const experiences = [
  {
    id: 1,
    title: "Adventure",
    subtitle: "Thrill Seekers",
    description:
      "Soar above ancient landscapes, dive into crystal waters, or trek through untouched wilderness. Every adventure is crafted for those who dare to explore.",
    image: adventureImage,
    icon: Compass,
    color: "terracotta",
  },
  {
    id: 2,
    title: "Wellness",
    subtitle: "Mind & Body",
    description:
      "Rejuvenate your spirit in world-renowned spas, practice yoga at sunrise, and discover inner peace in the most serene corners of the earth.",
    image: wellnessImage,
    icon: Heart,
    color: "sage",
  },
  {
    id: 3,
    title: "Culinary",
    subtitle: "Taste the World",
    description:
      "Savor authentic flavors from Michelin-starred restaurants to hidden local gems. Every meal tells a story of culture and tradition.",
    image: culinaryImage,
    icon: Utensils,
    color: "gold",
  },
];

const ExperienceBlock = ({
  experience,
  index,
}: {
  experience: (typeof experiences)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-200px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const isReversed = index % 2 === 1;

  const Icon = experience.icon;

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${
        isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
      } gap-8 lg:gap-16 items-center`}
    >
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? 60 : -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full lg:w-1/2 relative overflow-hidden rounded-2xl"
      >
        <motion.div style={{ y: imageY }} className="relative aspect-video">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-midnight/20" />
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? -60 : 60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-full lg:w-1/2 space-y-6"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-full bg-accent/10">
            <Icon className="w-6 h-6 text-accent" />
          </div>
          <span className="font-sans text-sm text-accent tracking-widest uppercase">
            {experience.subtitle}
          </span>
        </div>

        <h3 className="font-serif text-4xl md:text-5xl text-foreground">
          {experience.title}
          <span className="text-gradient-gold"> Journeys</span>
        </h3>

        <p className="font-sans text-lg text-muted-foreground leading-relaxed">
          {experience.description}
        </p>

        <motion.button
          onClick={() => {
            const element = document.querySelector("#stories");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          whileHover={{ x: 5 }}
          className="inline-flex items-center gap-3 font-sans font-medium text-foreground hover:text-accent transition-colors group"
        >
          Discover More
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

const ExperiencesSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="experiences" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-sans text-sm text-accent tracking-widest uppercase"
          >
            Curated Experiences
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6"
          >
            Immerse Yourself in
            <span className="text-gradient-gold"> Extraordinary</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Beyond destinations, we craft experiences that transform the way you see the world.
          </motion.p>
        </div>

        {/* Experience Blocks */}
        <div className="space-y-24 lg:space-y-32">
          {experiences.map((experience, index) => (
            <ExperienceBlock
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
