import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule, // ✅ Esto soluciona todos los errores de ion-icon, ion-buttons, etc.
  ],
})
export class InicioPage {
  constructor(private router: Router) {}

  goTo(page: string) {
    this.router.navigateByUrl(`/${page}`);
  }

  cards = [
    { title: 'Panel de Control', page: 'tab1', image: '/assets/panel.jpg' },
    { title: 'Pacientes', page: 'tab2', image: '/assets/pacientes.jpg' },
    { title: 'Citas', page: 'citas', image: '/assets/citas.jpg' },
    { title: 'Reporte Médico', page: 'reporte-medico', image: '/assets/reporte-medico.jpg' },
    { title: 'Reporte Pacientes', page: 'reporte-pacientes', image: '/assets/reporte-pacientes.jpg' },
    { title: 'Ajustes', page: 'ajustes', image: '/assets/ajustes.png' }
  ];
}
