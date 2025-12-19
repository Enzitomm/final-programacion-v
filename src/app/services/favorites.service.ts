import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export type Favorito = {
  id?: string;
  nombre: string;
  nota?: string;
  imagen?: string;
  createdAt: number;
};



@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private app = initializeApp(environment.firebase);
  private db = getFirestore(this.app);

  constructor(private auth: AuthService) {}

  private favCol() {
    const uid = this.auth.currentUser?.uid;
    if (!uid) throw new Error('No hay usuario logueado');
    return collection(this.db, `users/${uid}/favoritos`);

  }

async crear(nombre: string, nota: string = '', imagen: string = '') {
  return addDoc(this.favCol(), { nombre, nota, imagen, createdAt: Date.now() });
}



  async listar(): Promise<Favorito[]> {
    const q = query(this.favCol(), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
  }

  async borrar(id: string) {
    const uid = this.auth.currentUser?.uid;
    if (!uid) throw new Error('No hay usuario logueado');
    return deleteDoc(doc(this.db, `users/${uid}/favoritos/${id}`));

  }

  async editar(id: string, data: Partial<Favorito>) {
    const uid = this.auth.currentUser?.uid;
    if (!uid) throw new Error('No hay usuario logueado');
    const { id: _, ...rest } = data as any;
    return updateDoc(doc(this.db, `users/${uid}/favoritos/${id}`), rest);

  }
}
