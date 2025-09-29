import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'inicio',
        loadComponent: () =>
          import('../tab1/tab1.page').then((m) => m.Tab1Page),
      },
      {
        path: 'reporte-pacientes',
        loadComponent: () =>
          import('../reportes/reporte-pacientes.page').then((m) => m.ReportePacientesPage),
      },
      {
        path: 'reporte-medico',
        loadComponent: () =>
          import('../reportes/reporte-medico.page').then((m) => m.ReporteMedicoPage),
      },
      {
        path: 'pacientes',
        loadComponent: () =>
          import('../tab2/tab2.page').then((m) => m.Tab2Page),
      },
      {
        path: 'perfil',
        loadComponent: () =>
          import('../tab3/tab3.page').then((m) => m.Tab3Page),
      },
      {
        path: 'citas',
        loadComponent: () =>
          import('../citas/citas.page').then((m) => m.CitasPage),
      },
      {
        path: 'paciente/:id',
        loadComponent: () =>
          import('../paciente/paciente.page').then((m) => m.PacientePage),
      },
      {
<<<<<<< HEAD
=======
        path: 'libros',
        loadComponent: () =>
          import('../paginas/libros/libros.page').then((m) => m.LibrosPage),
      },
      {
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
        path: '',
        redirectTo: '/tabs/inicio',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/inicio',
    pathMatch: 'full',
  },
];
