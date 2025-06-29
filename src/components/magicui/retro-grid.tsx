import { cn } from "@/lib/utils";
import React from "react";

interface RetroGridProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function RetroGrid({ className, ...props }: RetroGridProps) {
  return (
    <div
      className={cn(
        // Menghapus kelas opacity dari sini agar tidak menimpa warna garis
        "pointer-events-none absolute h-full w-full overflow-hidden [perspective:200px]",
        className,
      )}
      {...props}
    >
      {/* Grid */}
      <div className="absolute inset-0 [transform:rotateX(35deg)]">
        <div
          className={cn(
            "animate-grid",
            "[background-repeat:repeat] [background-size:60px_60px] [height:300vh] [inset:0%_0px] [margin-left:-50%] [transform-origin:100%_0_0] [width:600vw]",
            // PERBAIKAN: Nilai opacity pada RGBA dinaikkan lagi agar lebih cerah.
            "[background-image:linear-gradient(to_right,rgba(255,255,255,0.3)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.3)_1px,transparent_0)]",
          )}
        />
      </div>

      {/* Fading gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent to-90%" />
    </div>
  );
}
