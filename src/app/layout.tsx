// src/app/layout.tsx

"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import ToasterContext from "./api/contex/ToasetContex"; // Sesuaikan path jika perlu
import "../styles/index.css";
import "../styles/prism-vsc-dark-plus.css";
import PreLoader from "@/components/Common/PreLoader"
import Footer from "@/components/Footer"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <html suppressHydrationWarning={true} className="!scroll-smooth" lang="en">
      <head />

      <body className="bg-slate-950">
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="preloader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <PreLoader onFinished={() => setIsLoading(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cek !isLoading sebelum merender konten utama */}
        {!isLoading && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0 }}
          >
            <SessionProvider>
              <ThemeProvider
                attribute="class"
                enableSystem={false}
                defaultTheme="dark" // Diubah ke 'dark' agar sesuai tema
              >
                <ToasterContext />
                {children}
                <Footer />
              </ThemeProvider>
            </SessionProvider>
          </motion.div>
        )}
      </body>
    </html>
  );
}
