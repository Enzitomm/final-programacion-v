import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';
  msg = '';

  constructor(private auth: AuthService, private router: Router) {}

  async onLogin() {
    this.msg = 'Intentando...';
    try {
      await this.auth.login(this.email, this.password);
      this.msg = 'Login OK ✅';
      await this.router.navigateByUrl('/catalogo');
    } catch (e: any) {
      this.msg = e?.message ?? 'Error';
    }
  }
}

