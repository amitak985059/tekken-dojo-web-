import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const appRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./modules/arena/arena.component').then((m) => m.ArenaComponent)
      },
      {
        path: 'controls',
        loadComponent: () =>
          import('./modules/controls/controls.component').then((m) => m.ControlsComponent)
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./modules/landing/landing.component').then((m) => m.LandingComponent)
      },
      { path: '**', redirectTo: '' }
    ]
  }
];
