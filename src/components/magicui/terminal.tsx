"use client";

import { cn } from "@/lib/utils";
import { motion, useInView, type MotionProps } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

// --- AnimatedSpan ---
// Sekarang menerima prop 'startAnimation' untuk memicu animasi
interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  startAnimation?: boolean;
}

export const AnimatedSpan = ({
  children,
  delay = 0,
  className,
  startAnimation = false, // Prop baru
  ...props
}: AnimatedSpanProps) => (
  <motion.div
    initial={{ opacity: 0, y: 5 }}
    // Animasi hanya berjalan jika startAnimation adalah true
    animate={startAnimation ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.4, delay: delay / 1000, ease: "easeOut" }}
    className={cn("grid text-sm font-normal tracking-tight", className)}
    {...props}
  >
    {children}
  </motion.div>
);

// --- TypingAnimation ---
// Sekarang juga menerima prop 'startAnimation'
interface TypingAnimationProps extends MotionProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  startAnimation?: boolean;
  as?: React.ElementType;
}

export const TypingAnimation = ({
  children,
  className,
  duration = 50,
  delay = 0,
  startAnimation = false, // Prop baru
  as: Component = "span",
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== "string") {
    throw new Error("TypingAnimation: children must be a string.");
  }

  const MotionComponent = motion(Component);
  const [displayedText, setDisplayedText] = useState<string>("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // Hanya jalankan timer jika startAnimation adalah true
    if (!startAnimation) return;

    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [delay, startAnimation]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
      }
    }, duration);

    return () => {
      clearInterval(typingEffect);
    };
  }, [children, duration, started]);

  return (
    <MotionComponent
      className={cn("text-sm font-normal tracking-tight", className)}
      {...props}
    >
      {displayedText}
      <span className="animate-caret-blink text-gray-400">|</span>
    </MotionComponent>
  );
};

// --- Terminal ---
// Komponen ini sekarang menjadi "orkestrator" animasi
interface TerminalProps {
  children: React.ReactNode;
  className?: string;
}

export const Terminal = ({ children, className }: TerminalProps) => {
  const ref = useRef(null);
  // 'useInView' akan mendeteksi saat komponen ini masuk ke viewport
  const isInView = useInView(ref, { once: true, margin: "0px 0px -150px 0px" });

  return (
    <div
      ref={ref} // Ref dipasang di sini
      className={cn(
        "z-10 h-full max-h-[450px] w-full max-w-lg rounded-xl border border-slate-700 bg-slate-900/80 shadow-2xl backdrop-blur-sm",
        className,
      )}
    >
      <div className="flex flex-col border-b border-slate-700 p-3">
        <div className="flex flex-row gap-x-2">
          <div className="h-3 w-3 rounded-full bg-red-500"></div>
          <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      <pre className="p-4">
        <code className="grid gap-y-1 overflow-auto">
          {/* Secara otomatis memberikan prop 'startAnimation' ke semua anak-anaknya */}
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(child as React.ReactElement<any>, {
                startAnimation: isInView,
              });
            }
            return child;
          })}
        </code>
      </pre>
    </div>
  );
};
