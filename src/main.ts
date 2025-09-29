import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
<<<<<<< HEAD
import { defineCustomElements } from 'ionicons/dist/loader';

defineCustomElements(window);

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
=======
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { enableIndexedDbPersistence, getFirestore, provideFirestore } from '@angular/fire/firestore';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
<<<<<<< HEAD
  ],
});
=======
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => {
      const db = getFirestore();
      // Attempt to enable persistence; ignore browsers that do not support it.
      enableIndexedDbPersistence(db).catch((err) => {
        console.warn('Firestore persistence could not be enabled', err);
      });
      return db;
    }),
  ],
}).catch((err) => console.error(err));
>>>>>>> 31fa2bca9ff3912125822cec14136e2a529aed70
