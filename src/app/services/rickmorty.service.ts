import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RickMortyService {
  private base = 'https://rickandmortyapi.com/api';

  async buscarPersonajes(nombre: string) {
    const url = `${this.base}/character/?name=${encodeURIComponent(nombre || '')}`;
    const res = await fetch(url);

    if (!res.ok) {
      // la API devuelve 404 si no hay resultados
      return [];
    }

    const data = await res.json();
    return data.results ?? [];
  }
}
