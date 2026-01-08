"use client";

import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden w-full">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground font-display mb-4">
              Master Tech Interviews with <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Real-World Practice
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mt-4">
              Scroll to see the magic happen
            </p>
          </>
        }
      >
        <div className="relative w-full h-full min-h-[400px]">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&h=720&fit=crop&q=80"
            alt="Tech Interview Practice - Team collaboration"
            fill
            className="object-cover rounded-2xl"
            draggable={false}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1400px"
            unoptimized={false}
          />
        </div>
      </ContainerScroll>
    </div>
  );
}

