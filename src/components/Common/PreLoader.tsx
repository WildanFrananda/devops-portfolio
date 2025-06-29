// src/components/PreLoader.tsx

"use client";

import React, { useState, useEffect, useRef, forwardRef } from "react";
import { motion } from "framer-motion";
import { GitBranch, Server, Cloud, Laptop } from "lucide-react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { cn } from "@/lib/utils";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-slate-700 bg-slate-900 p-3 shadow-2xl",
        className
      )}
    >
      {children}
    </div>
  );
});
Circle.displayName = "Circle";

// PERBAIKAN: Preloader sekarang menerima prop onFinished
const PreLoader = ({ onFinished }: { onFinished: () => void }) => {
  // Timer untuk memanggil onFinished setelah animasi selesai
  useEffect(() => {
    console.log("Preloader mounted, starting timer...");
    const timer = setTimeout(() => {
      console.log("Preloader timer finished, calling onFinished.");
      onFinished();
    }, 4200); // Durasi disesuaikan dengan animasi beam
    return () => clearTimeout(timer);
  }, [onFinished]);

  const containerRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const serverRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  return (
    // Div ini akan di-handle oleh AnimatePresence di layout
    <div className="fixed left-0 top-0 z-[999999] flex h-screen w-screen flex-col items-center justify-center gap-y-8 bg-slate-950">
      <h2 className="text-2xl font-bold text-white">The Lanangs Protocol</h2>
      
      <div
        className="relative flex h-80 w-full max-w-lg items-center justify-center"
        ref={containerRef}
      >
        <div className="flex size-full flex-col items-stretch justify-between gap-10">
          <div className="flex flex-row items-center justify-between">
            <Circle ref={codeRef}>
              <GitBranch className="h-6 w-6 text-sky-400" />
            </Circle>
            <Circle ref={cloudRef}>
              <Cloud className="h-6 w-6 text-sky-400" />
            </Circle>
          </div>
          <div className="flex flex-row items-center justify-between">
            <Circle ref={userRef}>
              <Laptop className="h-6 w-6 text-sky-400" />
            </Circle>
            <Circle ref={serverRef}>
              <Server className="h-6 w-6 text-sky-400" />
            </Circle>
          </div>
        </div>

        {/* Aliran data dari Code ke Server */}
        <AnimatedBeam
          duration={3}
          containerRef={containerRef}
          fromRef={codeRef}
          toRef={serverRef}
          curvature={75}
          endYOffset={-10}
        />
        {/* Aliran data dari Server ke Cloud */}
        <AnimatedBeam
          duration={3}
          containerRef={containerRef}
          fromRef={serverRef}
          toRef={cloudRef}
          curvature={-75}
          endYOffset={10}
        />
        {/* Aliran data dari Cloud ke Pengguna (Laptop) */}
        <AnimatedBeam
          duration={3}
          containerRef={containerRef}
          fromRef={cloudRef}
          toRef={userRef}
          curvature={75}
          endYOffset={-10}
          reverse
        />
        {/* Aliran data kembali ke Code (CI/CD loop) */}
        <AnimatedBeam
          duration={3}
          containerRef={containerRef}
          fromRef={userRef}
          toRef={codeRef}
          curvature={-75}
          endYOffset={10}
          reverse
        />
      </div>
      <p className="text-slate-400">Initializing DevOps pipeline...</p>
    </div>
  );
};

export default PreLoader;
