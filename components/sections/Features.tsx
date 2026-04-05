"use client";

import { motion } from "framer-motion";
import { MapPin, Bell, RefreshCw, Tag, History, WifiOff } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "GPS Geofencing",
      description: "Define circular zones on a map. The app monitors entry and exit events in the background.",
    },
    {
      icon: <Bell className="h-6 w-6" />,
      title: "Smart Notifications",
      description: "Reminders fire only once per location entry. No duplicate alerts, no notification spam.",
    },
    {
      icon: <RefreshCw className="h-6 w-6" />,
      title: "Snooze Until Return",
      description: "Snooze a reminder and it re-fires the next time you enter the zone.",
    },
    {
      icon: <Tag className="h-6 w-6" />,
      title: "Categories",
      description: "Organize reminders by Work, School, Personal, and Errands for quick filtering.",
    },
    {
      icon: <History className="h-6 w-6" />,
      title: "Trigger History",
      description: "See a log of every reminder that fired — where, when, and whether you acted on it.",
    },
    {
      icon: <WifiOff className="h-6 w-6" />,
      title: "Works Offline",
      description: "Geofencing works without an internet connection. Reminders sync when you&apos;re back online.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="features" className="py-24 bg-[#F4F4F6] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
            Features
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-bg-dark)] mb-4">
            Everything You Need
          </h3>
          <p className="text-[var(--color-text-muted)] text-lg">
            A comprehensive set of tools to ensure you never miss a location-based task.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-[var(--color-bg-dark)] mb-3">
                {feature.title}
              </h4>
              <p className="text-[#52525B] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
