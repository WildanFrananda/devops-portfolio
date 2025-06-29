// src/components/Team/SingleTeam.tsx

import Image from "next/image";
import Link from "next/link";
import { Twitter, Instagram, Linkedin, Github, Facebook } from "lucide-react";
import { MagicCard } from "@/components/magicui/magic-card";
import { type TeamType } from "@/types/team";

const SingleTeam = ({ team }: { team: TeamType }) => {
  const { image, name, designation, twitterLink, instagramLink, linkedinLink, githubLink, facebookLink } = team;

  return (
    // Menggunakan kembali MagicCard untuk memberikan background
    <MagicCard className="flex h-full w-full flex-col items-center justify-between p-8 shadow-2xl">
      {/* Bagian Atas: Foto, Nama, Jabatan */}
      <div className="text-center">
        <div className="relative mx-auto h-28 w-28">
          <Image
            src={image}
            alt={name}
            className="w-full rounded-full border-2 border-slate-700 object-cover"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="mt-4 flex min-h-[80px] flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          <p className="mt-1 text-sm text-sky-400">{designation}</p>
        </div>
      </div>
      
      {/* Bagian Bawah: Sosial Media */}
      <div className="mt-5 flex h-5 items-center justify-center gap-5">
        {linkedinLink && linkedinLink !== "/#" && (
          <Link aria-label="LinkedIn link" href={linkedinLink} target="_blank" className="text-slate-400 transition-colors hover:text-white">
            <Linkedin className="h-5 w-5" />
          </Link>
        )}
        {twitterLink && twitterLink !== "/#" && (
          <Link aria-label="Twitter link" href={twitterLink} target="_blank" className="text-slate-400 transition-colors hover:text-white">
            <Twitter className="h-5 w-5" />
          </Link>
        )}
        {facebookLink && facebookLink !== "/#" && (
          <Link aria-label="Facebook link" href={facebookLink} target="_blank" className="text-slate-400 transition-colors hover:text-white">
            <Facebook className="h-5 w-5" />
          </Link>
        )}
        {instagramLink && instagramLink !== "/#" && (
          <Link aria-label="Instagram link" href={instagramLink} target="_blank" className="text-slate-400 transition-colors hover:text-white">
            <Instagram className="h-5 w-5" />
          </Link>
        )}
        {githubLink && githubLink !== "/#" && (
          <Link aria-label="GitHub link" href={githubLink} target="_blank" className="text-slate-400 transition-colors hover:text-white">
            <Github className="h-5 w-5" />
          </Link>
        )}
      </div>
    </MagicCard>
  );
};

export default SingleTeam;
