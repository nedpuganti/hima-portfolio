import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent),
    title: 'Hima Manne · Luxury Brand, Interiors & Lifestyle'
  },
  { path: '**', redirectTo: '' }
];
