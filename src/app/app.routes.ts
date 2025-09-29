<<<<<<< HEAD
import { Routes } from '@angular/router';

export const routes: Routes = [
  // Página de login
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage),
  },

  // Página de inicio
  {
    path: 'inicio',
    loadComponent: () => import('./inicio/inicio.page').then(m => m.InicioPage),
  },

  // Tabs (si tienes un sistema de tabs)
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.routes),
  },

  // Otras páginas sueltas
  {
    path: 'tab1',
    loadComponent: () => import('./tab1/tab1.page').then(m => m.Tab1Page),
  },
  {
    path: 'tab2',
    loadComponent: () => import('./tab2/tab2.page').then(m => m.Tab2Page),
  },

  {
    path: 'tab3',
    loadComponent: () => import('./tab3/tab3.page').then(m => m.Tab3Page),
  },
  {
    path: 'citas',
    loadComponent: () => import('./citas/citas.page').then(m => m.CitasPage),
  },
  {
    path: 'reporte-medico',
    loadComponent: () => import('./reportes/reporte-medico.page').then(m => m.ReporteMedicoPage),
  },
  {
    path: 'reporte-pacientes',
    loadComponent: () => import('./reportes/reporte-pacientes.page').then(m => m.ReportePacientesPage),
  },
  {
    path: 'ajustes',
    loadComponent: () => import('./ajustes/ajustes.page').then(m => m.AjustesPage),
  },
  {
    path: 'notificaciones',
    loadComponent: () => import('./notificaciones/notificaciones.page').then(m => m.NotificacionesPage),
  },

  // Páginas “About” de tu login

  {
    path: 'about/gallery',
    loadComponent: () => import('./about/gallery/gallery.page').then(m => m.GalleryPage)
  },
  {
    path: 'about/about-us',
    loadComponent: () => import('./about/about-us/about-us.page').then(m => m.AboutUsPage)
  },
  {
    path: 'about/contacts',
    loadComponent: () => import('./about/contacts/contacts.page').then(m => m.ContactsPage)
  },

    {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
=======
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'nombre-pagina',
    loadComponent: () => import('./nombre-pagina/nombre-pagina.page').then((m) => m.NombrePaginaPage),
  },  {
    path: 'libros',
    loadComponent: () => import('./paginas/libros/libros.page').then( m => m.LibrosPage)
  },

];
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
