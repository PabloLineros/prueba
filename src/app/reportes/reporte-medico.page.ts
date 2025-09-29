import { Component } from '@angular/core';
import {
  IonHeader,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonItem,
  IonLabel,
  IonIcon,
} from '@ionic/angular/standalone';
import { HeaderNavComponent } from '../shared/header-nav/header-nav.component';

@Component({
  selector: 'app-reporte-medico',
  templateUrl: './reporte-medico.page.html',
  styleUrls: ['./reporte-medico.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonItem,
    IonLabel,
    IonIcon,
    HeaderNavComponent,
  ],
})
export class ReporteMedicoPage {}

