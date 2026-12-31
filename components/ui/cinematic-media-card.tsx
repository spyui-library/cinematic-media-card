"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }

import { Play } from "lucide-react";

export function CinematicMediaCard({ 
  thumbnailSrc,
  videoSrc,
  title,
  description,
  className 
}: { 
  thumbnailSrc: string;
  videoSrc: string;
  title: string;
  description: string;
  className?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ scale: isHovered ? 1.02 : 1 }}
      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-zinc-900 shadow-xl cursor-pointer group",
        className
      )}
    >
      {/* Background Image / Video */}
      <div className="absolute inset-0 z-0">
        <img 
          src={thumbnailSrc} 
          alt={title}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
            isHovered ? "opacity-0" : "opacity-100"
          )}
        />
        {isHovered && (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className={cn(
        "absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500",
        isHovered ? "opacity-100" : "opacity-60"
      )} />

      {/* Play Button */}
      <div className={cn(
        "absolute inset-0 z-20 flex items-center justify-center transition-all duration-500",
        isHovered ? "scale-110 opacity-0" : "scale-100 opacity-100"
      )}>
        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
          <Play className="w-6 h-6 ml-1" />
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-8 flex flex-col justify-end">
        <motion.h3 
          layout
          className="text-2xl font-bold text-white mb-2"
        >
          {title}
        </motion.h3>
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="text-white/70 text-sm leading-relaxed overflow-hidden"
            >
              <div className="pt-2">{description}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}


export default CinematicMediaCard;
