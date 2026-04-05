"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, Check, MapPin, Menu, Download } from "lucide-react";

export default function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section className="relative overflow-hidden bg-[#0A0A0F] pt-32 pb-24 md:pt-48 md:pb-32 lg:min-h-screen flex items-center border-[var(--color-bg-dark)]">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="flex flex-col max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <motion.div variants={itemVars} className="mb-6 flex justify-center lg:justify-start">
              <span className="inline-flex items-center rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--color-primary)] backdrop-blur-sm shadow-[0_0_15px_rgba(79,110,247,0.3)]">
                📍 Location-Aware Reminders
              </span>
            </motion.div>

            <motion.h1
              variants={itemVars}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
            >
              Reminders That Know <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[#839bf9]">
                Where You Are
              </span>
            </motion.h1>

            <motion.p
              variants={itemVars}
              className="text-lg md:text-xl text-[var(--color-text-muted)] mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Stop setting timers for things that depend on location. LocRem notifies you the moment you arrive — not before, not after.
            </motion.p>

            <motion.div variants={itemVars} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold rounded-full px-8 py-4 transition-all duration-200 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-[var(--color-primary)]/25"
              >
                <Download className="h-5 w-5" />
                <span>Download APK (Free)</span>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white/5 text-white font-semibold rounded-full px-8 py-4 transition-all duration-200"
              >
                <span>Learn How It Works</span>
                <ArrowRight className="h-5 w-5" />
              </a>
            </motion.div>

            <motion.div variants={itemVars} className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-sm font-medium text-white/60">
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--color-primary)]" /> GPS-Powered</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--color-primary)]" /> No Subscription</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[var(--color-primary)]" /> Works Offline</span>
            </motion.div>
          </motion.div>

          {/* Visual/Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[340px] flex justify-center lg:justify-end animate-float"
          >
            <div className="relative w-[320px] h-[650px] bg-[#12121A] rounded-[3rem] border-[8px] border-[#2A2A35] shadow-2xl shadow-black/50 overflow-hidden flex flex-col">
              {/* Phone Top Notch */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                <div className="w-1/3 h-full bg-[#2A2A35] rounded-b-xl" />
              </div>
              
              {/* App Header */}
              <div className="bg-[#1C1C26] pt-12 pb-6 px-6 shadow-sm border-b border-white/5 z-10">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-white font-bold text-xl">Hey there,</h3>
                    <p className="text-[#A1A1AA] text-sm">2 active reminders</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center border border-[var(--color-primary)]/30">
                    <span className="text-[var(--color-primary)] font-bold">JD</span>
                  </div>
                </div>
              </div>

              {/* Map Fake UI */}
              <div className="flex-1 bg-[#0A0A0F] relative overflow-hidden flex flex-col justify-center items-center px-4">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                
                {/* Notification Card */}
                <div className="relative z-10 w-full bg-[#1C1C26] border border-[var(--color-primary)]/40 rounded-2xl p-4 shadow-xl shadow-[var(--color-primary)]/10 backdrop-blur-sm -mt-20">
                  <div className="flex items-start gap-4">
                    <div className="bg-[var(--color-primary)] p-2 rounded-xl mt-1">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--color-primary)] mb-1 uppercase tracking-wider">Arrived &middot; Grocery Store</p>
                      <h4 className="text-white font-semibold text-[15px] mb-1">Buy rice, eggs, and cooking oil</h4>
                      <p className="text-[#A1A1AA] text-xs">Home essentials list</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex gap-2">
                    <button className="flex-1 py-2 text-sm font-medium text-white hover:bg-white/5 rounded-lg transition-colors">Done</button>
                    <button className="flex-1 py-2 text-sm font-medium bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors">View List</button>
                  </div>
                </div>

                {/* Second background card to show depth */}
                <div className="absolute top-1/2 w-[90%] left-[5%] bg-[#1C1C26] border border-white/5 rounded-2xl p-4 shadow-sm opacity-50 translate-y-16 scale-95 blur-[1px]">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#2A2A35] p-2 rounded-xl">
                      <MapPin className="h-5 w-5 text-[#A1A1AA]" />
                    </div>
                    <div>
                      <h4 className="text-[#A1A1AA] font-semibold text-sm">Print presentation</h4>
                      <p className="text-[#A1A1AA]/60 text-xs">At: The Office</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Bottom Nav Bar Fake */}
              <div className="h-20 bg-[#1C1C26] border-t border-white/5 flex justify-around items-center px-6 pb-2 z-20">
                <div className="flex flex-col items-center gap-1 text-[var(--color-primary)]">
                  <MapPin className="h-6 w-6" />
                  <div className="h-1 w-1 rounded-full bg-[var(--color-primary)] mt-0.5" />
                </div>
                <div className="text-[#A1A1AA]">
                  <Check className="h-6 w-6 opacity-60" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center -translate-y-4 shadow-lg shadow-[var(--color-primary)]/30 border-4 border-[#12121A]">
                  <span className="text-white text-2xl font-light mb-1">+</span>
                </div>
                <div className="text-[#A1A1AA]">
                  <Play className="h-6 w-6 opacity-60" />
                </div>
                <div className="text-[#A1A1AA]">
                  <Menu className="h-6 w-6 opacity-60" />
                </div>
              </div>
            </div>
            
            {/* Glow behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-[var(--color-primary)] rounded-full blur-[100px] opacity-20 -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
