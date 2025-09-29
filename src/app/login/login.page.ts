<<<<<<< HEAD
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
=======
import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
import {
  IonContent,
  IonButton,
  IonIcon,
<<<<<<< HEAD
  IonImg,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonLabel,
  IonItem,
  IonList,
  IonSegment,
  IonSegmentButton
} from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';
=======
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonSegment,
  IonSegmentButton,
  IonCard,
  IonCardContent,
  IonNote,
  IonSpinner,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { pulseOutline } from 'ionicons/icons';

import { AuthService, InvalidCredentialsError } from '../servicios/auth.service';
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
<<<<<<< HEAD
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonButton,
    IonIcon,
    IonImg,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonLabel,
    IonItem,
    IonList,
    IonSegment,
    IonSegmentButton,
    RouterLink
  ]
})
export class LoginPage {
  hospital: string = '';
  email: string = '';
  password: string = '';
  segment: string = 'login';

  constructor(private router: Router) {}  // <-- inyecta el router

  submit() {
    // Aquí podrías agregar validaciones o login real
    console.log('Login submitted', this.hospital, this.email, this.password);

    // Redirige a la página de inicio
    this.router.navigate(['/inicio']);
  }
}

=======
  imports: [
    IonContent,
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonSegment,
    IonSegmentButton,
    IonCard,
    IonCardContent,
    IonNote,
    IonSpinner,
    FormsModule,
    NgIf,
    RouterLink,
  ],
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  constructor() {
    addIcons({ pulseOutline });
  }

  async submit(): Promise<void> {
    if (!this.email || !this.password) {
      this.errorMessage = 'Ingresa tu correo y contraseña.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      await this.authService.signIn(this.email, this.password);
      this.router.navigate(['/tabs/inicio']);
    } catch (error) {
      console.error('Error al iniciar sesión', error);
      this.errorMessage = this.mapFirebaseError(error);
    } finally {
      this.loading = false;
    }
  }

  private mapFirebaseError(error: unknown): string {
    if (error instanceof InvalidCredentialsError) {
      return error.message;
    }

    return 'No se pudo iniciar sesión. Inténtalo de nuevo.';
  }
}
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
