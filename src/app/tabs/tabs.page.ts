import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  home,
  homeOutline,
  people,
  peopleOutline,
  personCircle,
  calendar,
  calendarOutline,
  chatbubblesOutline,
  chevronForward,
  chevronDownOutline,
  documentTextOutline,
  mailOutline,
  callOutline,
  logOutOutline,
  warningOutline,
  createOutline,
  medkitOutline,
  pulseOutline,
  fitnessOutline,
  chevronBack,
  timeOutline,
  businessOutline,
  addOutline,
  funnelOutline,
  eyeOutline,
  notificationsOutline,
  settingsOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonRouterOutlet],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {
    addIcons({
      home,
      people,
      personCircle,
      calendar,
      chatbubblesOutline,
      chevronForward,
      homeOutline,
      peopleOutline,
      calendarOutline,
      chevronDownOutline,
      documentTextOutline,
      mailOutline,
      callOutline,
      logOutOutline,
      warningOutline,
      createOutline,
      medkitOutline,
      pulseOutline,
      fitnessOutline,
      chevronBack,
      timeOutline,
      businessOutline,
      addOutline,
      funnelOutline,
      eyeOutline,
      notificationsOutline,
      settingsOutline,
    });
  }
}
