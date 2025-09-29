import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { arrowBackOutline } from 'ionicons/icons'; // <- Importa el icono

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonIcon
  ],
})
export class NotificacionesPage {
  // Definimos la propiedad para poder usarla en el template
  arrowBackOutline = arrowBackOutline;

  notifications = [
    'María García López agendó nueva hora',
    'Juan Pérez canceló su cita',
    'Carla Ramírez actualizó sus datos',
    'Dr. López agregó un nuevo informe',
  ];

  constructor(private router: Router) {}

  goToInicio() {
    this.router.navigate(['/inicio']);
  }
}
