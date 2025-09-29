import { inject, Injectable } from '@angular/core';
import { addDoc, collection, Firestore, getDocs, limit, query, where } from '@angular/fire/firestore';

export interface UsuarioPerfil {
  id: string;
  correo?: string;
  [key: string]: unknown;
}

export class InvalidCredentialsError extends Error {
  constructor(message = 'Credenciales incorrectas.') {
    super(message);
    this.name = 'InvalidCredentialsError';
  }
}

export class DuplicateEmailError extends Error {
  constructor(message = 'Ya existe un usuario registrado con ese correo.') {
    super(message);
    this.name = 'DuplicateEmailError';
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly firestore = inject(Firestore);
  private readonly collectionName = 'usuarios';


  async signIn(email: string, password: string): Promise<UsuarioPerfil> {
    const usuariosRef = collection(this.firestore, this.collectionName);
    const usuariosQuery = query(
      usuariosRef,
      where('correo', '==', email),
      where('contraseña', '==', password),
      limit(1),
    );

    const snapshot = await getDocs(usuariosQuery);
    if (snapshot.empty) {
      throw new InvalidCredentialsError();
    }

    const docSnap = snapshot.docs[0];
    return { id: docSnap.id, ...docSnap.data() } as UsuarioPerfil;
  }

  async register(email: string, password: string): Promise<UsuarioPerfil> {
    const usuariosRef = collection(this.firestore, this.collectionName);
    const existing = await getDocs(query(usuariosRef, where('correo', '==', email), limit(1)));
    if (!existing.empty) {
      throw new DuplicateEmailError();
    }

    const docRef = await addDoc(usuariosRef, {
      correo: email,
      contraseña: password,
      idTipoUsuario: '',
    });

    return { id: docRef.id, correo: email, contraseña: password, idTipoUsuario: '' } as UsuarioPerfil;
  }
}
