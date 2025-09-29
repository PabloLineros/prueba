import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonItem,
  IonAvatar,
  IonLabel,
  IonChip,
  IonSegment,
  IonSegmentButton,
  IonList,
  IonNote,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderNavComponent } from '../shared/header-nav/header-nav.component';

@Component({
  selector: 'app-paciente',
  templateUrl: './paciente.page.html',
  styleUrls: ['./paciente.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonCard,
    IonCardContent,
    IonItem,
    IonAvatar,
    IonLabel,
    IonChip,
    IonSegment,
    IonSegmentButton,
    IonList,
    IonNote,
    IonGrid,
    IonRow,
    IonCol,
    IonBadge,
    FormsModule,
    RouterLink,
    RouterLinkActive,
    HeaderNavComponent,
  ],
})
export class PacientePage {
  segment: string = 'resumen';

  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigate([path]);
  }
}
