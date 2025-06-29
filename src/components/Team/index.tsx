// src/components/Team/Team.tsx

"use client";

import SingleTeam from "./SingleTeam";
import { type TeamType } from "@/types/team";
import { RetroGrid } from "@/components/magicui/retro-grid";
import { motion } from "framer-motion"; // Impor motion untuk animasi
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text"; // Impor komponen teks baru
import { Marquee } from "@/components/magicui/marquee";

const teamData: TeamType[] = [
  {
    id: 1,
    name: "Wildan Frananda",
    designation: "Software Engineer",
    image: "/images/team/wildan.png",
    twitterLink: "",
    instagramLink: "https://www.instagram.com/wildan_frananda.dev/",
    linkedinLink: "https://www.linkedin.com/in/wildan-frananda/",
    githubLink: "https://github.com/WildanFrananda",
    facebookLink: "",
  },
  {
    id: 2,
    name: "Ahmad Riziq",
    designation: "DevOps Engineer",
    image: "/images/team/riziq.jpeg",
    twitterLink: "/#",
    instagramLink: "https://www.instagram.com/hi_zieq/",
    linkedinLink: "https://www.linkedin.com/in/ahmad-riziq-66aa652b6/",
    githubLink: "",
    facebookLink: "https://web.facebook.com/ahmad.rizik.353/",
  },
  {
    id: 3,
    name: "Arly Haryanto Pamungkas",
    designation: "DevOps Engineer",
    image: "/images/team/arly.png",
    twitterLink: "https://x.com/arly_bungsu28?s=21",
    instagramLink: "https://www.instagram.com/arly.pamungkas",
    linkedinLink: "",
    githubLink: "",
    facebookLink: "",
  },
  {
    id: 4,
    name: "Ades Qosasih Tampubolon",
    designation: "Network Engineer",
    image: "/images/team/ades.jpeg",
    twitterLink: "",
    instagramLink: "https://www.instagram.com/adess_____",
    linkedinLink: "",
    githubLink: "",
    facebookLink: "",
  },
  {
    id: 5,
    name: "Muhammad Rifanul Haq Ihsani",
    designation: "Network Engineer",
    image: "/images/team/haqi.jpeg",
    twitterLink: "",
    instagramLink: "",
    linkedinLink: "",
    githubLink: "",
    facebookLink: "",
  },
];

// Membagi data untuk tampilan desktop 3D
const firstColumn = teamData.slice(0, 3);
const secondColumn = [...teamData.slice(3, 5), teamData[0]]; // Mengisi kolom kedua agar seimbang

const Team = () => {
  return (
    <section 
      id="team" 
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-950 py-20"
    >
      <RetroGrid />

      <div className="container relative z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-2 block text-lg font-semibold text-sky-400">
            Our Experts
          </span>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-[40px] md:leading-[1.2]">
            <AnimatedGradientText>Perkenalkan Tim Kami</AnimatedGradientText>
          </h2>
          <p className="text-base leading-relaxed text-slate-400 sm:leading-relaxed">
            Setiap anggota tim kami membawa keahlian unik dan dedikasi penuh untuk memastikan kesuksesan proyek DevOps Anda.
          </p>
        </motion.div>

        {/* --- Layout Responsif --- */}
        <div className="relative w-full">
          {/* Tampilan 3D untuk Desktop (lg dan lebih besar) */}
          <div className="hidden lg:relative lg:flex lg:h-[500px] lg:w-full lg:flex-row lg:items-center lg:justify-center lg:gap-8 lg:overflow-hidden lg:[perspective:800px]">
            <div
              className="flex flex-row justify-center gap-8"
              style={{
                transform: "rotateX(10deg) rotateY(-15deg) rotateZ(0deg)",
              }}
            >
              <Marquee pauseOnHover vertical className="[--duration:40s]">
                {firstColumn.map((team) => (
                  <SingleTeam key={team.id} team={team} />
                ))}
              </Marquee>
              <Marquee reverse pauseOnHover vertical className="[--duration:40s]">
                {secondColumn.map((team, i) => (
                  <SingleTeam key={`${team.id}-${i}`} team={team} />
                ))}
              </Marquee>
            </div>
            {/* PERBAIKAN: Menghapus div gradien gelap di kiri dan kanan */}
          </div>

          {/* Tampilan Marquee Horizontal Sederhana untuk Mobile & Tablet */}
          <div className="block lg:hidden">
            <Marquee pauseOnHover className="[--duration:60s]">
              {teamData.map((team) => (
                <SingleTeam key={team.id} team={team} />
              ))}
            </Marquee>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Team;
