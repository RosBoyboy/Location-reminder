"use client";

import { motion } from "framer-motion";
import { Download as DownloadIcon, Star, QrCode } from "lucide-react";

export default function Download() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="download" className="py-24 bg-[#0A0A0F] relative border-t border-[#1F1F2E]">
      <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Stop Missing Tasks?
          </h2>
          <p className="text-[var(--color-text-muted)] text-xl max-w-2xl mx-auto">
            Download LocRem free. No account needed to get started.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
        >
          {/* Download APK Button */}
          <a
            href="#"
            className="flex items-center gap-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white border border-[var(--color-primary-dark)] rounded-xl px-6 py-3 transition-colors w-[240px] justify-center shadow-lg shadow-[var(--color-primary)]/20"
          >
            <DownloadIcon className="h-7 w-7" />
            <div className="text-left font-sans">
              <div className="text-[12px] uppercase tracking-wider text-white/80 font-medium">
                Direct Download
              </div>
              <div className="text-[1.15rem] font-bold leading-tight">Android APK</div>
            </div>
          </a>

          {/* iOS Button (Disabled) */}
          <div className="relative group">
            <button
              disabled
              className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white/50 rounded-xl px-6 py-3 cursor-not-allowed w-[220px]"
            >
              <div className="text-left">
                <div className="text-xl font-semibold opacity-70">Coming to iOS</div>
              </div>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-white text-xs font-bold py-1 px-3 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              iOS version coming soon
            </div>
          </div>
        </motion.div>

        {/* QR Code Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <p className="text-[var(--color-text-muted)] mb-4 text-sm font-medium uppercase tracking-wider">
            Or scan the QR code
          </p>
          <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center p-2 mb-8 mx-auto hover:scale-105 transition-transform">
             <div className="w-full h-full border-4 border-black border-dashed flex flex-col items-center justify-center gap-1">
               <QrCode className="h-8 w-8 text-black" />
               <span className="text-black text-[10px] font-bold">QR Code</span>
             </div>
          </div>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center gap-2 text-[#A1A1AA]"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <span className="font-semibold text-white ml-2">4.8</span>
          <span className="mx-2">&middot;</span>
          <span>200+ downloads</span>
        </motion.div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[var(--color-primary)] opacity-5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
