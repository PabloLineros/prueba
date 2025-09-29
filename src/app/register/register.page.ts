import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonSpinner,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService, DuplicateEmailError } from '../servicios/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    IonContent,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonNote,
    IonSpinner,
    FormsModule,
    NgIf,
    RouterLink,
  ],
})
export class RegisterPage {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  async submit(): Promise<void> {
    if (!this.email || !this.password) {
      this.errorMessage = 'Completa tu correo y una contraseña.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      await this.authService.register(this.email, this.password);
      this.router.navigate(['/login']);
    } catch (error) {
      this.errorMessage = this.mapError(error);
    } finally {
      this.loading = false;
    }
  }

  private mapError(error: unknown): string {
    if (error instanceof DuplicateEmailError) {
      return error.message;
    }

    return 'No se pudo crear la cuenta. Inténtalo nuevamente.';
  }
}
