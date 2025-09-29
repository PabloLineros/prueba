import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonAvatar, IonLabel, IonList, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderNavComponent } from '../shared/header-nav/header-nav.component';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonAvatar, IonLabel, IonList, IonButton, IonIcon, RouterLink, RouterLinkActive, HeaderNavComponent],
})
export class Tab3Page {
  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigate([path]);
  }
}
