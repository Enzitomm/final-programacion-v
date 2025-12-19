import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
msg = '';

  constructor(private auth: AuthService) {}

  async onRegister(email: string, password: string) {
    try {
      await this.auth.register(email, password);
      this.msg = 'Usuario creado ✅';
    } catch (e: any) {
      this.msg = e?.message ?? 'Error';
    }
  }
}

