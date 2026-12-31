import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { ControlBinding, FighterProfile } from '../../models/game.model';
import { UnityWebglService } from '../../services/unity-webgl.service';

@Component({
  selector: 'app-arena',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './arena.component.html'
})
export class ArenaComponent implements AfterViewInit, OnDestroy {
  @ViewChild('unityCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly unity = inject(UnityWebglService);
  readonly state$ = this.unity.state$;

  showControls = true;

  readonly controls: ControlBinding[] = [
    { action: 'Move / Double-Tap Dash', p1: 'A / D', p2: '← / →' },
    { action: 'Jump (+ Air J/K)', p1: 'W or Space', p2: '↑' },
    { action: 'Crouch / Low Sweep', p1: 'S / S + K', p2: '↓ / ↓ + Num 2' },
    { action: 'Light Punch / 3-Hit Combo', p1: 'J (J → J → K)', p2: 'Num 1' },
    { action: 'Heavy Kick', p1: 'K', p2: 'Num 2' },
    { action: 'Guard-Break Throw', p1: 'G or J + K', p2: 'Num 5' },
    { action: 'Block (80% Reduction)', p1: 'L (hold)', p2: 'Num 3 (hold)' },
    { action: 'Super Move (100% Meter)', p1: 'U or I', p2: 'Num 4' },
    { action: 'Pause / Rematch / Dummy', p1: 'Esc / R / T', p2: 'Esc / R / T' }
  ];

  readonly fighters: FighterProfile[] = [
    {
      id: 'kairo',
      name: 'KAIRO',
      title: 'Crimson Fist Martial Artist',
      style: 'Balanced Striker',
      hp: 100,
      speed: 'High',
      power: 'High',
      specialMove: 'Dragon Uppercut',
      accentClass: 'border-dojo-crimson/70'
    },
    {
      id: 'vex',
      name: 'VEX',
      title: 'Neon Cyber-Ninja',
      style: 'Agile Rushdown',
      hp: 100,
      speed: 'Very High',
      power: 'Medium-High',
      specialMove: 'Cyber Katana Slash',
      accentClass: 'border-dojo-cyan/70'
    },
    {
      id: 'titan',
      name: 'TITAN',
      title: 'Heavy Arena Brawler',
      style: 'Powerhouse Grappler',
      hp: 125,
      speed: 'Medium',
      power: 'Extreme',
      specialMove: 'Titan Breaker',
      accentClass: 'border-dojo-gold/70'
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
