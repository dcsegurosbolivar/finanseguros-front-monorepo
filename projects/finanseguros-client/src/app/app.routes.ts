import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'muric',
    pathMatch: 'full',
  },
  {
    path: 'muric',
    loadComponent: () =>
      import('./pages/muric/muric.component').then((m) => m.MuricComponent),
  },
  {
    path: 'cotizador',
    loadComponent: () =>
      import('./pages/financing-options/financing-options.component').then(
        (m) => m.FinancingOptionsComponent,
      ),
  },
  {
    path: 'firma',
    loadComponent: () =>
      import('./pages/sign-promissory/sign-promissory.component').then(
        (m) => m.SignPromissoryComponent,
      ),
  },
];
