// src/components/Footer/Footer.tsx

import Link from "next/link";
import { motion } from "framer-motion";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { Gitlab, Linkedin, Instagram, Twitter, Github } from "lucide-react"; // Menambahkan ikon

const Footer = () => {
  return (
    <footer className="relative w-full border-t border-slate-800 bg-slate-950 px-4 py-6">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 md:flex-row">
        
        {/* Bagian Kiri: Copyright */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center text-sm text-slate-400 md:text-left"
        >
          © {new Date().getFullYear()} The Lanangs. All rights reserved.
        </motion.p>
        
        {/* Bagian Tengah: Dock Ikon Sosial Media */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <Dock>
            <DockIcon>
              <Link href="https://www.linkedin.com/in/wildanfrananda" target="_blank" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-slate-400 transition-colors hover:text-white" />
              </Link>
            </DockIcon>
            <DockIcon>
              <Link href="https://gitlab.com/WildanFrananda" target="_blank" aria-label="GitLab">
                <Gitlab className="h-5 w-5 text-slate-400 transition-colors hover:text-white" />
              </Link>
            </DockIcon>
            <DockIcon>
              <Link href="https://www.instagram.com/wildan_frananda.dev/" target="_blank" aria-label="Instagram">
                <Instagram className="h-5 w-5 text-slate-400 transition-colors hover:text-white" />
              </Link>
            </DockIcon>
            <DockIcon>
              <Link href="https://github.com/WildanFrananda" target="_blank" aria-label="Twitter">
                <Github className="h-5 w-5 text-slate-400 transition-colors hover:text-white" />
              </Link>
            </DockIcon>
          </Dock>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center text-sm text-slate-400 md:text-right"
        >
          Designed & Developed by{" "}
          <span className="font-semibold text-white">Wildan Frananda</span>
        </motion.p>

      </div>
    </footer>
  );
};

export default Footer;
