import { Component, Input } from '@angular/core';
<<<<<<< HEAD
import { Router } from '@angular/router';
=======
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
import { CommonModule } from '@angular/common';
import {
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonBackButton,
  IonPopover,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/angular/standalone';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header-nav',
  templateUrl: './header-nav.component.html',
  styleUrls: ['./header-nav.component.scss'],
  standalone: true,
  imports: [CommonModule, IonToolbar, IonButtons, IonButton, IonIcon, IonBackButton, IonPopover, IonList, IonItem, IonLabel, RouterLink, RouterLinkActive],
})
export class HeaderNavComponent {
  @Input() showBack = false;
  @Input() backHref = '/tabs/inicio';
  @Input() userLabel = 'DR. CARLOS MENDOZA';
  @Input() hideUser = false;
<<<<<<< HEAD
  constructor(private router: Router){}


  goToAjustes() {
    this.router.navigate(['/ajustes']);

  
  }

  goHome() {
  this.router.navigate(['/inicio']);
}


  goToNotificaciones() {
  this.router.navigateByUrl('/notificaciones');
}

=======
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
}
