import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FavoritesService, Favorito } from '../../services/favorites.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.scss',
})
export class Favoritos {
  nombre = '';
  nota = '';
  msg = '';
  favoritos: Favorito[] = [];

constructor(private fav: FavoritesService, private auth: AuthService, private router: Router) {}


async ngOnInit() {
  const u = await this.auth.waitForUser();
  if (!u) {
    this.msg = 'Tenés que iniciar sesión';
    await this.router.navigateByUrl('/login');
    return;
  }
  await this.cargar();
}


  async cargar() {
    try {
      this.favoritos = await this.fav.listar();
    } catch (e: any) {
      this.msg = e?.message ?? 'Error cargando';
    }
  }

  async agregar() {
    if (!this.nombre.trim()) {
      this.msg = 'Poné un nombre';
      return;
    }
    try {
      await this.fav.crear(this.nombre, this.nota);
      this.nombre = '';
      this.nota = '';
      this.msg = 'Guardado ✅';
      await this.cargar();
    } catch (e: any) {
      this.msg = e?.message ?? 'Error guardando';
    }
  }

  async borrar(id: string) {
    try {
      await this.fav.borrar(id);
      await this.cargar();
    } catch (e: any) {
      this.msg = e?.message ?? 'Error borrando';
    }
  }
}

