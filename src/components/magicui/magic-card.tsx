"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import React from "react";
import { cn } from "@/lib/utils";

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
  gradientSize?: number;
  gradientFrom?: string;
  gradientTo?: string;
}

// Versi final yang direvisi untuk efek visual yang tepat
export function MagicCard({
  children,
  className,
  gradientSize = 300,
  // Warna diubah menjadi sedikit lebih terang
  gradientFrom = "#A16207", // Warna amber yang lebih cerah
  gradientTo = "#78350F",   // Warna amber gelap
}: MagicCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    // Wadah utama yang mendeteksi posisi mouse
    <div
      onMouseMove={(e) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
      }}
      className={cn("group relative w-full rounded-2xl border border-slate-800 bg-slate-950", className)}
    >
      {/* Lapisan 1: Efek "Aura" atau Glow di belakang */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-75"
        style={{
          background: useMotionTemplate`
            radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientFrom}, ${gradientTo}, transparent 70%)
          `,
        }}
      />
      {/* Lapisan 2: Konten Anda yang berada di atas glow */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
