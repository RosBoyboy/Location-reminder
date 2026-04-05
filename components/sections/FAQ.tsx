"use client";

import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Does it drain my battery?",
    answer: "LocRem uses low-power geofencing APIs built into Android. Battery impact is minimal — similar to apps like Google Maps running in the background.",
  },
  {
    question: "Does it work without internet?",
    answer: "Yes. Geofence detection works fully offline. Your reminders sync to the cloud when you reconnect.",
  },
  {
    question: "How accurate is the location trigger?",
    answer: "Triggers fire within a radius you define (minimum 50 meters). Accuracy depends on your device&apos;s GPS and signal conditions.",
  },
  {
    question: "Can I set multiple reminders for the same location?",
    answer: "Absolutely. Add as many reminders per location as you need, each with its own category and text.",
  },
  {
    question: "Will it notify me every time I enter a zone?",
    answer: "By default, once per entry. You can snooze a reminder so it only re-fires the next time you enter the zone after leaving.",
  },
  {
    question: "Is my location data private?",
    answer: "Your location is processed on-device for geofence detection. Only the zone coordinates you set are stored in our database — not your live GPS trail.",
  },
];

export default function FAQ() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <h2 className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-3">
            Questions & Answers
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-bg-dark)] mb-4">
            Frequently Asked Questions
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion.Root
            type="single"
            collapsible
            className="flex flex-col gap-4"
          >
            {faqs.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="bg-[var(--color-bg-light)] border border-[var(--color-border)] rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-[var(--color-primary)]/50 focus-within:border-[var(--color-primary)] transition-all"
              >
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="flex flex-1 items-center justify-between py-5 px-6 text-left text-lg font-semibold text-[var(--color-bg-dark)] transition-colors hover:text-[var(--color-primary)] focus:outline-none group">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 text-[var(--color-text-muted)] transition-transform duration-300 ease-[cubic-bezier(0.87,_0,_0.13,_1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--color-primary)]" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-[#52525B] text-[15px] leading-relaxed data-[state=closed]:animate-slideUp data-[state=open]:animate-slideDown">
                  <div className="px-6 pb-5 pt-0">{faq.answer}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </motion.div>
      </div>
    </section>
  );
}
