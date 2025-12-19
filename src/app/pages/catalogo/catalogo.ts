import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RickMortyService } from '../../services/rickmorty.service';
import { FavoritesService } from '../../services/favorites.service';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  q = '';
  msg = '';
  personajes: any[] = [];

constructor(
  private api: RickMortyService,
  private fav: FavoritesService,
  private auth: AuthService
) {}


  async ngOnInit() {
    await this.buscar();
  }

  async buscar() {
    this.msg = 'Buscando...';
    this.personajes = await this.api.buscarPersonajes(this.q);
    this.msg = this.personajes.length ? '' : 'Sin resultados';
  }

  async agregarAFavoritos(p: any) {
    if (!this.auth.currentUser) {
  this.msg = 'Iniciá sesión para guardar favoritos';
  return;
}

  try {
    await this.fav.crear(
      p.name,
      `${p.species} • ${p.status}`,
      p.image
    );
    this.msg = 'Agregado a favoritos ✅';
  } catch (e: any) {
    this.msg = e?.message ?? 'Error agregando';
  }
}



}

