import { Component } from '@angular/core';
import { IonHeader, IonContent, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonButtons, IonButton, IonSearchbar, IonSegment, IonSegmentButton, IonItem, IonLabel, IonBadge, IonChip } from '@ionic/angular/standalone';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderNavComponent } from '../shared/header-nav/header-nav.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonHeader,
    IonContent,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardContent,
    IonButtons,
    IonButton,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonItem,
    IonLabel,
    IonBadge,
    IonChip,
    RouterLink,
    RouterLinkActive,
    HeaderNavComponent,
  ],
})
export class Tab1Page {
  constructor(private router: Router) {}

  go(path: string) {
    this.router.navigate([path]);
  }
}
