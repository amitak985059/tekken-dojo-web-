import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-5xl mx-auto px-6 py-12 space-y-8">
      <div class="rounded-2xl border border-slate-800 bg-gradient-to-br from-dojo-panel to-slate-950 p-8 space-y-4">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-dojo-crimson/20 text-dojo-crimson border border-dojo-crimson/40">
          3D Browser Fighting Game
        </span>
        <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
          TEKKEN DOJO <span class="text-dojo-gold">3D</span>
        </h1>
        <p class="text-slate-300 max-w-2xl">
          Custom-modeled in Blender, powered by Unity 6 WebGL, and shipped in Angular 19.
          Battle across the Sunset Japanese Dojo and Cyberpunk Neon Rooftop in 1P vs AI, 2P Local,
          3-Stage Arcade Ladder, or Training Dojo.
        </p>
        <div class="pt-2">
          <a
            routerLink="/"
            class="inline-flex items-center px-6 py-3 rounded-xl font-black tracking-wider bg-dojo-gold hover:bg-amber-400 text-black transition"
          >
            PLAY NOW IN BROWSER →
          </a>
        </div>
      </div>
    </section>
  `
})
export class LandingComponent {}
