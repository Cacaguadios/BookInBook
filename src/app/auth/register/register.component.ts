import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  username: string = '';
  email: string = '';
  password: string = '';
  fullName: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  registerUser() {
    if (!this.username || !this.email || !this.password) {
      alert('Todos los campos obligatorios deben estar llenos.');
      return;
    }

    const userData = {
      username: this.username,
      email: this.email,
      password: this.password,
      full_name: this.fullName
    };

    this.authService.register(userData).subscribe(
      response => {
        alert('Usuario registrado con éxito');
      },
      error => {
        console.error('Error al registrar:', error);
        alert(error.error.detail || 'Error en el registro');
      }
    );
  }
}
