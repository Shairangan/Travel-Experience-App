import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-santorini.jpg";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const scrollToDestinations = () => {
    const element = document.querySelector("#destinations");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Santorini sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 mb-6"
        >
          <MapPin className="w-4 h-4 text-gold" />
          <span className="font-sans text-sm text-primary-foreground/80 tracking-widest uppercase">
            Discover the World
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-primary-foreground leading-tight max-w-5xl"
        >
          Explore Beyond
          <span className="block text-gradient-gold">Borders</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 font-sans text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed"
        >
          Embark on extraordinary journeys to the world's most breathtaking destinations.
          Where luxury meets adventure, and every moment becomes a cherished memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector("#destinations");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-10 py-4 bg-accent text-accent-foreground rounded-full font-sans font-medium text-lg shadow-elevated hover:shadow-2xl transition-shadow"
          >
            Start Your Journey
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector("#destinations");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-10 py-4 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 rounded-full font-sans font-medium text-lg backdrop-blur-sm hover:bg-primary-foreground/20 transition-colors"
          >
            View Destinations
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToDestinations}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1.2, duration: 0.6 },
            y: { delay: 1.5, duration: 2, repeat: Infinity },
          }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
