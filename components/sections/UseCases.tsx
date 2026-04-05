"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, GraduationCap, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UseCases() {
  const tabs = [
    { id: "student", label: "Student", icon: <GraduationCap className="h-4 w-4" /> },
    { id: "work", label: "Work", icon: <Briefcase className="h-4 w-4" /> },
    { id: "personal", label: "Personal Life", icon: <ShoppingBag className="h-4 w-4" /> },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const useCaseContent = {
    student: {
      description:
        "Juggling classes, assignments, and campus events is hard enough. Let LocRem remind you to submit your essay right when you walk into the lecture hall, or to pay your lunch balance when you enter the cafeteria.",
      reminders: [
        { location: "School", text: "Submit your assignment before class" },
        { location: "Library", text: "Review notes for tomorrow's exam" },
        { location: "Cafeteria", text: "Pay your lunch balance" },
      ],
    },
    work: {
      description:
        "Keep your professional tasks tied to the office. LocRem ensures you remember to prep for the big meeting the second you step into the conference room, or grab the client gift from your car when you park.",
      reminders: [
        { location: "Office", text: "Log your attendance" },
        { location: "Meeting Room", text: "Pull up the presentation" },
        { location: "Parking Lot", text: "Grab the client gift from your car" },
      ],
    },
    personal: {
      description:
        "Running errands just got easier. Get notified to buy groceries when you reach the store, water the plants when you get home, or check tire pressure at the gas station. Never forget an errand again.",
      reminders: [
        { location: "Grocery Store", text: "Buy rice, eggs, and cooking oil" },
        { location: "Home", text: "Water the plants" },
        { location: "Gas Station", text: "Check tire pressure" },
      ],
    },
  };

  const currentContent = useCaseContent[activeTab as keyof typeof useCaseContent];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="use-cases" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
            Use Cases
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-bg-dark)] mb-4">
            Built for Real Life
          </h3>
          <p className="text-[var(--color-text-muted)] text-lg">
            See how LocRem adapts to your daily routine, whether you&apos;re at work, school, or running errands.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-16 relative z-10">
          <div className="flex space-x-2 bg-[var(--color-bg-light)] p-1.5 rounded-full border border-[var(--color-border)] shadow-shadow-sm overflow-x-auto max-w-full hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative px-6 py-3 text-sm font-semibold rounded-full flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 outline-none z-10",
                  activeTab === tab.id ? "text-white" : "text-[#52525B] hover:text-[var(--color-bg-dark)]"
                )}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-[var(--color-primary)] rounded-full -z-10 shadow-md shadow-[var(--color-primary)]/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-5xl mx-auto min-h-[400px] flex items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full absolute top-0 left-0"
            >
              {/* Left Column: Notification Cards */}
              <div className="flex flex-col gap-4 pt-2">
                {currentContent.reminders.map((reminder, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="bg-white border border-[var(--color-border)] rounded-2xl p-5 shadow-lg shadow-[var(--color-border)]/50 flex gap-4 hover:border-[var(--color-primary)]/50 transition-colors"
                  >
                    <div className="bg-[var(--color-bg-light)] p-3 rounded-xl border border-[var(--color-border)] self-start text-[var(--color-primary)] mt-0.5">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider">
                          Arrived &middot; {reminder.location}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)]">Just now</span>
                      </div>
                      <h4 className="text-[var(--color-bg-dark)] font-semibold text-[15px] leading-snug">
                        {reminder.text}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right Column: Description */}
              <div className="flex flex-col justify-center bg-[var(--color-bg-light)] rounded-3xl p-10 border border-[var(--color-border)]">
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center text-[var(--color-primary)] shadow-sm border border-[var(--color-border)] mb-8 shadow-sm">
                  {tabs.find((t) => t.id === activeTab)?.icon}
                </div>
                <h3 className="text-2xl font-bold text-[var(--color-bg-dark)] mb-4">
                  For {tabs.find((t) => t.id === activeTab)?.label}
                </h3>
                <p className="text-[#52525B] text-lg leading-relaxed">
                  {currentContent.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
