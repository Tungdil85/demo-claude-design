import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'relays',
    loadComponent: () =>
      import('./pages/relay-manager/relay-manager-page').then((m) => m.RelayManagerPage),
  },
  { path: '', pathMatch: 'full', redirectTo: 'relays' },
  { path: '**', redirectTo: 'relays' },
];
