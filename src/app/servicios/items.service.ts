import { inject, Injectable } from '@angular/core';
import { collection, collectionData, doc, Firestore, setDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Libro {
  id?: string;
  titulo: string;
  autor: string;
  descripcion?: string;
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private readonly firestore = inject(Firestore);
  private readonly collectionName = 'libros';

  getLibros(): Observable<Libro[]> {
    const librosRef = collection(this.firestore, this.collectionName);
    return collectionData(librosRef, { idField: 'id' }) as Observable<Libro[]>;
  }

  upsertLibro(libro: Libro): Promise<void> {
    const id = libro.id ?? crypto.randomUUID();
    const libroDoc = doc(this.firestore, `${this.collectionName}/${id}`);
    return setDoc(libroDoc, { ...libro, id });
  }
}
