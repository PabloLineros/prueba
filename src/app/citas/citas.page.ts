import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/angular/standalone';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderNavComponent } from '../shared/header-nav/header-nav.component';

@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonIcon, IonButton, RouterLink, RouterLinkActive, HeaderNavComponent],
})
export class CitasPage {
  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigate([path]);
  }
}
