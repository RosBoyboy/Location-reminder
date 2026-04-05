"use client";

import { motion } from "framer-motion";
import { Edit3, MapPin, BellRing } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: <Edit3 className="h-6 w-6" />,
      title: "Set a Reminder",
      description: "Write what you need to do and give it a category (Work, School, Errands).",
    },
    {
      number: "02",
      icon: <MapPin className="h-6 w-6" />,
      title: "Pin a Location",
      description: "Drop a pin on the map or search for a place. Set a radius for the trigger zone.",
    },
    {
      number: "03",
      icon: <BellRing className="h-6 w-6" />,
      title: "Get Notified On Arrival",
      description: "When your phone enters the zone, the reminder fires instantly — no matter what time it is.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
            How It Works
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-bg-dark)] mb-4">
            Three simple steps to never forget again
          </h3>
          <p className="text-[var(--color-text-muted)] text-lg">
            Forget about time. Tell LocRem where you need to be, and it handles the rest.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-px border-t-2 border-dashed border-[var(--color-border)] -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-[var(--color-bg-light)] border-4 border-white shadow-xl shadow-black/5 flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 group-hover:border-[var(--color-primary)] transition-all duration-300">
                <div className="absolute inset-0 rounded-full flex items-center justify-center text-[var(--color-primary)]">
                  {step.icon}
                </div>
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[var(--color-primary)] text-white font-bold text-xs flex items-center justify-center shadow-lg border-2 border-white">
                  {step.number}
                </span>
              </div>
              <h4 className="text-xl font-bold text-[var(--color-bg-dark)] mb-3">
                {step.title}
              </h4>
              <p className="text-[#52525B] leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
