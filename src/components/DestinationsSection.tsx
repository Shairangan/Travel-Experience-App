import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import baliImage from "@/assets/destination-bali.jpg";
import alpsImage from "@/assets/destination-alps.jpg";
import maldivesImage from "@/assets/destination-maldives.jpg";
import kyotoImage from "@/assets/destination-kyoto.jpg";

const destinations = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    description: "Tropical paradise with lush rice terraces, ancient temples, and world-class wellness retreats.",
    image: baliImage,
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Majestic mountain peaks, pristine alpine villages, and unforgettable winter adventures.",
    image: alpsImage,
  },
  {
    id: 3,
    name: "Maldives",
    country: "Indian Ocean",
    description: "Crystal-clear waters, overwater villas, and the ultimate tropical escape.",
    image: maldivesImage,
  },
  {
    id: 4,
    name: "Kyoto",
    country: "Japan",
    description: "Ancient temples, traditional gardens, and timeless cultural heritage.",
    image: kyotoImage,
  },
];

const DestinationCard = ({
  destination,
  index,
}: {
  destination: (typeof destinations)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <motion.img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-60 group-hover:opacity-70 transition-opacity duration-500" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <motion.span
          className="font-sans text-xs text-gold tracking-widest uppercase mb-2"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
        >
          {destination.country}
        </motion.span>

        <motion.h3
          className="font-serif text-3xl text-primary-foreground mb-3"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
        >
          {destination.name}
        </motion.h3>

        <motion.p
          className="font-sans text-sm text-primary-foreground/70 mb-4 line-clamp-2"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
        >
          {destination.description}
        </motion.p>

        <motion.button
          onClick={() => {
            const element = document.querySelector("#experiences");
            if (element) element.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 font-sans text-sm text-gold group-hover:gap-3 transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.6 }}
        >
          Explore
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const DestinationsSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="destinations" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-sans text-sm text-accent tracking-widest uppercase"
          >
            Featured Destinations
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6"
          >
            Where Dreams
            <span className="text-gradient-gold"> Come Alive</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Discover handpicked destinations that promise unforgettable experiences,
            from serene beaches to majestic mountains.
          </motion.p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsSection;
