"use client";

import { useEffect } from "react";
import Image from "next/image";
import logo from "../assets/img/logo-pix-bg.png";

export default function AboutMode({ isActive, onExit, onHardReset }) {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e) => {
      const key = typeof e.key === "string" ? e.key.toLowerCase() : "";

      // Handle D key - exit or hard reset
      if (key === "d") {
        e.preventDefault();
        const pressTime = Date.now();

        const handleKeyUp = () => {
          const duration = Date.now() - pressTime;
          if (duration > 3000) {
            onHardReset();
            window.location.reload();
          } else {
            onExit();
          }
          window.removeEventListener("keyup", handleKeyUpListener);
        };

        const handleKeyUpListener = (upEvent) => {
          if (upEvent.key.toLowerCase() === "d") {
            handleKeyUp();
          }
        };

        window.addEventListener("keyup", handleKeyUpListener);
        return;
      }

      // Escape key - exit
      if (key === "escape") {
        e.preventDefault();
        onExit();
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onExit, onHardReset]);

  if (!isActive) return null;

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-8">
        <Image
          src={logo}
          alt="PIGS Logo"
          width={200}
          height={200}
          priority
        />
        <div className="text-center">
          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-white/60">
            Opinionated Personal
            <br />
            Unmarketable RPN Calculator
            <br /><br />
            Created by RMV <br />
            USING NEXT.JS AND TAILWIND <br />
            SUCK MY DICK SWISSMICROS
            
          </p>
        </div>
      </div>
    </div>
  );
}