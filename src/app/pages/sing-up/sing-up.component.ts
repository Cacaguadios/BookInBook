import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-sing-up',
  standalone:true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './sing-up.component.html',
  styleUrl: './sing-up.component.css'
})
export class SingUpComponent {
  registerForm: FormGroup;
  message: string = '';
  success: boolean = false;
  passwordsDontMatch: boolean = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.registerForm = this.fb.group({
      full_name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  // Validar si las contraseñas coinciden
  checkPasswords(): void {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    this.passwordsDontMatch = password !== confirmPassword;
  }

  // Método para enviar los datos al backend
  onRegister(): void {
    if (this.registerForm.invalid || this.passwordsDontMatch) {
      this.message = 'Por favor, corrige los errores del formulario.';
      this.success = false;
      return;
    }

    const { full_name, username, email, password } = this.registerForm.value;

    this.authService.register({ full_name, username, email, password }).subscribe({
      next: () => {
        this.message = 'Registro exitoso. Redirigiendo...';
        this.success = true;
        setTimeout(() => {
          this.router.navigate(['/login']); // Redirige al login después del registro
        }, 2000);
      },
      error: (err) => {
        this.message = err.message;
        this.success = false;
      }
    });
  }
}
