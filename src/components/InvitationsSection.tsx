import React from 'react';
import { motion } from 'framer-motion';

export const InvitationsSection: React.FC = () => {
  return (
    <section
      id="invitations"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-8 sm:pt-12 pb-16 sm:pb-24 px-5 xs:px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow (Desktop) */}
      <div className="hidden md:block">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[30rem] h-[30rem] bg-[#D4AF37]/5 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[10px] sm:text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / DIGITAL INVITATIONS
          </span>
          <div className="w-16 sm:w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Minimal Editorial Block (No Cards) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-b border-[#8C6D4F]/30 py-8 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl space-y-4">
            <h2
              className="text-4xl xs:text-5xl sm:text-6xl tracking-tight uppercase leading-[0.88] select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                CUSTOM DIGITAL INVITATIONS
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                MARRIAGE • RANDAL UTSAV • ANY FUNCTION.
              </span>
            </h2>

            <p
              className="text-xs sm:text-sm md:text-[14.5px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              I also design and develop custom digital invitation websites for{' '}
              <span className="text-[#F7E7C4] font-medium">Marriage</span>,{' '}
              <span className="text-[#F7E7C4] font-medium">Randal Utsav</span>, and{' '}
              <span className="text-[#F7E7C4] font-medium">any family or cultural function</span>{' '}
              with full customization — including custom themes, event schedules, music, photo galleries, and venue maps.
            </p>

            <p
              className="text-xs sm:text-[13.5px] font-normal text-[#D4AF37]/90 leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Want to create a custom invitation or see sample invitation websites? Reach out through the Contact section below.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center space-x-3 px-7 py-4 border border-[#D4AF37] bg-[#16120E] hover:bg-[#D4AF37] text-[#F7E7C4] hover:text-black text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.15)] rounded-sm whitespace-nowrap"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span>CONTACT FOR INVITATION &amp; SAMPLES</span>
              <span className="text-sm" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvitationsSection;
