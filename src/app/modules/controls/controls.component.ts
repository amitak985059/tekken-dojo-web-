import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ControlBinding } from '../../models/game.model';

interface ComboMove {
  name: string;
  input: string;
  damage: string;
  notes: string;
}

@Component({
  selector: 'app-controls',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './controls.component.html'
})
export class ControlsComponent {
  readonly basicControls: ControlBinding[] = [
    { action: 'Move Left / Right', p1: 'A / D', p2: '← / →' },
    { action: 'Forward Dash / Backdash', p1: 'Double-tap A or D', p2: 'Double-tap ← or →' },
    { action: 'Jump', p1: 'W or Space', p2: '↑' },
    { action: 'Crouch', p1: 'Hold S', p2: 'Hold ↓' },
    { action: 'Light Punch', p1: 'J', p2: 'Numpad 1' },
    { action: 'Heavy Kick', p1: 'K', p2: 'Numpad 2' },
    { action: 'Block (80% Damage Reduction)', p1: 'Hold L', p2: 'Hold Numpad 3' },
    { action: 'Super Special Move (100% Meter)', p1: 'U or I', p2: 'Numpad 4' },
    { action: 'Guard-Break Throw', p1: 'G or J + K', p2: 'Numpad 5' }
  ];

  readonly systemControls: ControlBinding[] = [
    { action: 'Pause / Resume / Main Menu', p1: 'Esc', p2: 'Esc' },
    { action: 'Quick Rematch', p1: 'R', p2: 'R' },
    { action: 'Cycle Training Dummy (Stand / Block / Fight)', p1: 'T (Training Mode)', p2: 'T' }
  ];

  readonly combos: ComboMove[] = [
    {
      name: '3-Hit Tornado Finisher',
      input: 'J → J → K',
      damage: '44 DMG',
      notes: 'Chains Jab → Cross → 360° Spinning Kick with heavy knockback.'
    },
    {
      name: 'Low Sweep Kick',
      input: 'Hold S + K',
      damage: '13 DMG',
      notes: 'Hits low and bypasses standing blocks!'
    },
    {
      name: 'Guard-Break Throw',
      input: 'G (close range)',
      damage: '24 DMG',
      notes: 'Breaks right through blocking opponents and slams them across the dojo.'
    },
    {
      name: 'Flying Jump Kick / Air Punch',
      input: 'W / Space → K or J',
      damage: '16 / 12 DMG',
      notes: 'Attack while airborne to close distance over low sweeps.'
    },
    {
      name: 'Signature Super Move',
      input: 'U or I (at 100% Super)',
      damage: '32–38 DMG',
      notes: 'Kairo: Dragon Uppercut • Vex: Cyber Katana Slash • Titan: Titan Breaker.'
    }
  ];
}
