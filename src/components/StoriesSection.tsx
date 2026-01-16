import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import baliImage from "@/assets/destination-bali.jpg";
import alpsImage from "@/assets/destination-alps.jpg";
import kyotoImage from "@/assets/destination-kyoto.jpg";

const stories = [
  {
    id: 1,
    title: "A Week in the Balinese Highlands",
    excerpt:
      "Discovering the soul of Indonesia through ancient temples, hidden waterfalls, and the warmth of local hospitality.",
    image: baliImage,
    date: "Jan 10, 2026",
    readTime: "8 min read",
    category: "Adventure",
  },
  {
    id: 2,
    title: "Alpine Serenity: A Winter Escape",
    excerpt:
      "Finding peace among snow-capped peaks and cozy chalets in the heart of the Swiss Alps.",
    image: alpsImage,
    date: "Dec 28, 2025",
    readTime: "6 min read",
    category: "Wellness",
  },
  {
    id: 3,
    title: "Kyoto's Secret Gardens",
    excerpt:
      "A journey through time exploring the hidden zen gardens and ancient traditions of Japan's cultural heart.",
    image: kyotoImage,
    date: "Dec 15, 2025",
    readTime: "10 min read",
    category: "Culture",
  },
];

const StoryCard = ({
  story,
  index,
  isFeatured = false,
}: {
  story: (typeof stories)[0];
  index: number;
  isFeatured?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (isFeatured) {
    return (
      <motion.article
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-2xl cursor-pointer lg:col-span-2 lg:row-span-2"
      >
        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden">
          <motion.img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-overlay" />
        </div>

        <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-end">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-xs font-medium rounded-full w-fit mb-4"
          >
            {story.category}
          </motion.span>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground mb-4"
          >
            {story.title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-sans text-primary-foreground/80 mb-6 max-w-xl"
          >
            {story.excerpt}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-6 text-primary-foreground/70"
          >
            <span className="flex items-center gap-2 font-sans text-sm">
              <Calendar className="w-4 h-4" />
              {story.date}
            </span>
            <span className="flex items-center gap-2 font-sans text-sm">
              <Clock className="w-4 h-4" />
              {story.readTime}
            </span>
          </motion.div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-5">
        <motion.img
          src={story.image}
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-midnight/10 group-hover:bg-midnight/20 transition-colors" />
      </div>

      <span className="inline-block px-3 py-1 bg-secondary text-foreground text-xs font-medium rounded-full mb-3">
        {story.category}
      </span>

      <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-accent transition-colors">
        {story.title}
      </h3>

      <p className="font-sans text-sm text-muted-foreground mb-4 line-clamp-2">
        {story.excerpt}
      </p>

      <div className="flex items-center gap-4 text-muted-foreground">
        <span className="flex items-center gap-1.5 font-sans text-xs">
          <Calendar className="w-3.5 h-3.5" />
          {story.date}
        </span>
        <span className="flex items-center gap-1.5 font-sans text-xs">
          <Clock className="w-3.5 h-3.5" />
          {story.readTime}
        </span>
      </div>
    </motion.article>
  );
};

const StoriesSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section id="stories" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-sans text-sm text-accent tracking-widest uppercase"
            >
              Travel Stories
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4"
            >
              Tales from the
              <span className="text-gradient-gold"> Journey</span>
            </motion.h2>
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-6 md:mt-0 inline-flex items-center gap-2 font-sans font-medium text-foreground hover:text-accent transition-colors group"
          >
            View All Stories
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <StoryCard story={stories[0]} index={0} isFeatured />
          <div className="space-y-8">
            {stories.slice(1).map((story, index) => (
              <StoryCard key={story.id} story={story} index={index + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
