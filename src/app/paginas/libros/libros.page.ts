import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';

import { ItemsService, Libro } from '../../servicios/items.service';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [IonicModule, NgFor, NgIf, AsyncPipe],
  templateUrl: './libros.page.html',
  styleUrls: ['./libros.page.scss'],
})
export class LibrosPage {
  private readonly itemsService = inject(ItemsService);
  readonly libros$ = this.itemsService.getLibros();
}
