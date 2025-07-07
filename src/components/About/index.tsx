// src/components/About/About.tsx

"use client"

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/magicui/terminal";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { LineShadowText } from "../magicui/line-shadow-text"
import { VelocityScroll } from "../magicui/scroll-based-velocity"

const About = () => {
  return (
    <section
      id="about"
      className="relative flex h-screen w-full items-center justify-center bg-slate-950"
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          
          <div className="w-full px-4 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="mb-12 max-w-[540px] lg:mb-0"
            >
              <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-[40px] sm:leading-[1.2]">
                Gini Nih Cara The Lanangs Bikin DevOps Auto-Pilot!
              </h2>
              <p className="mb-10 text-base leading-relaxed text-slate-400">
                Lupakan deploy manual dan server yang bikin pusing. Kita ubah
                proses ribet jadi otomatis, efisien, dan super scalable. Fokus
                saja pada kodemu, biar kami yang urus sisanya.
              </p>

              <Link href="https://gitlab.com/stt-terpadu-nurul-fikri/devops/242/lanang-ogah-mundur/final-project" target="_blank">
                <InteractiveHoverButton>
                  Kepo Lebih Lanjut?
                </InteractiveHoverButton>
              </Link>
            </motion.div>
          </div>

          {/* Kolom Kanan: Terminal Interaktif */}
          <div className="w-full px-4 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Terminal>
                <TypingAnimation className="text-gray-400">
                  &gt; ./lanangs-protocol.sh --init
                </TypingAnimation>

                <AnimatedSpan delay={1500} className="text-green-400">
                  <span>✔ Automating deployment pipelines... [DONE]</span>
                </AnimatedSpan>

                <AnimatedSpan delay={2200} className="text-green-400">
                  <span>✔ Configuring cloud infrastructure... [DONE]</span>
                </AnimatedSpan>
                
                <AnimatedSpan delay={2900} className="text-yellow-400">
                  <span>~ Optimizing resource scalability...</span>
                </AnimatedSpan>

                <AnimatedSpan delay={3800} className="text-green-400">
                  <span>✔ Scaling policies applied... [DONE]</span>
                </AnimatedSpan>

                <AnimatedSpan delay={4500} className="text-blue-400">
                  <span>ℹ Collaboration workflow enhanced.</span>
                </AnimatedSpan>
                
                <TypingAnimation delay={5500} className="text-gray-400">
                  System is now on Auto-Pilot. The Lanangs, out.
                </TypingAnimation>
              </Terminal>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
