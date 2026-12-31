import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div class="relative border border-[#23232c] bg-[#101014] p-8 sm:p-12 overflow-hidden">
        <div class="absolute right-6 top-2 font-display text-[140px] sm:text-[210px] font-bold leading-none text-white/[0.03] select-none pointer-events-none">
          道場
        </div>
        <div class="relative max-w-2xl space-y-4">
          <div class="font-mono-code text-[11px] font-bold uppercase tracking-[0.26em] text-[#e11d2a]">
            3D ARCADE FIGHTER // BROWSER EDITION
          </div>
          <h1 class="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[0.06em] text-[#f4f1ea] leading-none">
            TEKKEN <span class="text-[#e11d2a]">DOJO</span> 3D
          </h1>
          <p class="text-sm sm:text-base text-[#9a9aa8] leading-relaxed">
            Three custom-rigged 3D fighters modeled in Blender and powered by Unity 6 WebGL.
            Battle across the Sunset Japanese Dojo and Cyberpunk Neon Rooftop in 1P vs AI,
            2P Local, 3-Stage Arcade Ladder, or Training Dojo.
          </p>
          <div class="flex flex-wrap gap-3 pt-3">
            <a
              routerLink="/"
              class="cut-corner px-7 py-3.5 bg-[#e11d2a] hover:bg-[#ff2b39] font-mono-code text-xs font-bold uppercase tracking-[0.18em] text-white transition"
            >
              Enter Arena →
            </a>
            <a
              routerLink="/controls"
              class="px-7 py-3.5 border border-[#2d2d38] bg-[#17171d] hover:border-[#f4f1ea] font-mono-code text-xs font-bold uppercase tracking-[0.18em] text-[#f4f1ea] transition"
            >
              View Move List
            </a>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="border border-[#23232c] bg-[#101014] p-6 space-y-2">
          <div class="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#d4a441]">STAGE 01</div>
          <h2 class="font-display text-3xl font-bold uppercase tracking-wide">SUNSET DOJO</h2>
          <p class="text-xs text-[#9898a6] leading-relaxed">
            Elevated tatami combat deck framed by a crimson Torii gate, glowing Chochin paper lanterns, and golden-hour mountain silhouettes.
          </p>
        </div>
        <div class="border border-[#23232c] bg-[#101014] p-6 space-y-2">
          <div class="font-mono-code text-[10px] uppercase tracking-[0.22em] text-[#38bdf8]">STAGE 02</div>
          <h2 class="font-display text-3xl font-bold uppercase tracking-wide">CYBER ROOFTOP</h2>
          <p class="text-xs text-[#9898a6] leading-relaxed">
            Rain-slicked metallic helipad overlooking a neon-cyan and magenta cyberpunk skyline — home stage of Vex and the Arcade Ladder Boss.
          </p>
        </div>
      </div>
    </section>
  `
})
export class LandingComponent {}
