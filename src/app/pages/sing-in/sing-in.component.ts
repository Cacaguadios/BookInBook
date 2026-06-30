import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sing-in',
  standalone:true,
  imports: [
    FormsModule,
    CommonModule,
    RouterModule,
  ],
  templateUrl: './sing-in.component.html',
  styleUrl: './sing-in.component.css'
})
export class SingInComponent {

  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    if (!this.email || !this.password) {
      alert("Por favor ingrese su email y contraseña.");
      return;
    }

    const credentials = { email: this.email, password: this.password };

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.authService.saveToken(response.access_token);
        alert('Inicio de sesión exitoso');
        sessionStorage.setItem('user_id', response.user_id);
        this.router.navigate(['/home']); // Redirigir al home
      },
      error: (err) => {
        alert(`Error: ${err.error.detail || 'Credenciales inválidas'}`);
      }
    });
  }
}
