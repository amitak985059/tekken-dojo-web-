import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FighterProfile } from '../../models/game.model';
import { UnityWebglService } from '../../services/unity-webgl.service';

@Component({
  selector: 'app-arena',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './arena.component.html'
})
export class ArenaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('unityCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly unity = inject(UnityWebglService);
  readonly state$ = this.unity.state$;

  readonly quickKeys = [
    { keys: ['A', 'D'], label: 'Move / 2x Dash' },
    { keys: ['W', 'SPACE'], label: 'Jump' },
    { keys: ['S'], label: 'Crouch / Sweep' },
    { keys: ['J'], label: 'Punch (J-J-K)' },
    { keys: ['K'], label: 'Heavy Kick' },
    { keys: ['L'], label: 'Block' },
    { keys: ['G'], label: 'Throw' },
    { keys: ['U'], label: 'Super', accent: true }
  ];

  readonly fighters: (FighterProfile & { code: string; hpPct: number; spdPct: number; pwrPct: number })[] = [
    {
      id: 'kairo',
      code: 'F-01',
      name: 'KAIRO',
      title: 'Crimson Fist',
      style: 'Karate Striker',
      hp: 100,
      speed: 'High',
      power: 'High',
      hpPct: 80,
      spdPct: 84,
      pwrPct: 82,
      specialMove: 'Dragon Uppercut',
      accentClass: 'bg-[#e11d2a]'
    },
    {
      id: 'vex',
      code: 'F-02',
      name: 'VEX',
      title: 'Phantom Blade',
      style: 'Cyber-Ninja',
      hp: 100,
      speed: 'Very High',
      power: 'Sharp',
      hpPct: 80,
      spdPct: 96,
      pwrPct: 76,
      specialMove: 'Cyber Katana Slash',
      accentClass: 'bg-[#38bdf8]'
    },
    {
      id: 'titan',
      code: 'F-03',
      name: 'TITAN',
      title: 'Iron Breaker',
      style: 'Heavy Brawler',
      hp: 125,
      speed: 'Steady',
      power: 'Extreme',
      hpPct: 100,
      spdPct: 62,
      pwrPct: 98,
      specialMove: 'Titan Breaker',
      accentClass: 'bg-[#d4a441]'
    }
  ];

  ngAfterViewInit(): void {
    void this.unity.mount(this.canvasRef.nativeElement);
  }

  ngOnDestroy(): void {
    void this.unity.unmount();
  }

  onFullscreen(): void {
    this.unity.enterFullscreen();
  }

  focusCanvas(): void {
    this.canvasRef.nativeElement.focus();
  }
}
