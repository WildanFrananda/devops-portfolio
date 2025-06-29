// src/components/Hero/index.tsx

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {Meteors} from "@/components/magicui/meteors";
import { TypingAnimation } from "@/components/magicui/typing-animation";
// Impor komponen tombol yang baru dan sudah rapi
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950"
    >
      <Meteors number={60} />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <TypingAnimation
          className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl lg:leading-tight"
          duration={70}
        >The Lanangs: Naikan Level Produktivitasmu.</TypingAnimation>

        <motion.p
          className="mx-auto mb-10 max-w-xl text-base font-medium text-gray-300 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.5,
            duration: 0.8,
            ease: "easeInOut",
          }}
        >
          Yo, kita The Lanangs! Kita ngulik automasi, pipeline CI/CD, dan cloud
          buat ngubah proses deploy yang ribet jadi otomatis dan efisien.
          Intinya, biar developer bisa fokus ngoding, bukan pusingin server.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.8,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="flex items-center justify-center"
        >
          {/* Implementasi yang benar dan rapi */}
          <Link href="https://gitlab.com/username" target="_blank">
            <InteractiveHoverButton>
              Lihat Proyek di GitLab
            </InteractiveHoverButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
