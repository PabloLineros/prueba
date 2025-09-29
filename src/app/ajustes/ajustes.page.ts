import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonLabel,
  IonItem,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonButton,
    IonLabel,
    IonItem,
    IonToggle,
    IonSelect,
    IonSelectOption,
    IonIcon
  ]
})
export class AjustesPage {

  darkMode = false;
  notificationsEnabled = true;
  language = 'es';

  constructor(private router: Router) {}

  toggleDarkMode() {
    document.body.classList.toggle('dark', this.darkMode);
  }

  toggleNotifications() {
    console.log('Notificaciones:', this.notificationsEnabled);
  }

  changeLanguage() {
    console.log('Idioma seleccionado:', this.language);
  }

  goHome() {
    this.router.navigate(['/tabs/inicio']);
  }
}

