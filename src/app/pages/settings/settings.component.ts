import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { SettingsService } from '../../services/settings.service';
import { ToastrService } from 'ngx-toastr';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';


@Component({
  selector: 'app-settings',
  standalone:true,
  imports: [NavbarComponent, ReactiveFormsModule, CommonModule ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
  animations: [
    trigger('fadeInSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class SettingsComponent implements OnInit {

  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  isSavingProfile = false;
  isChangingPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private settingsService: SettingsService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      full_name: [''],
      username: ['', [Validators.minLength(3)]],
      phone_number: [''],
      email: ['', [Validators.email]],
      description: ['']
    });

    this.passwordForm = this.fb.group({
      current_password: ['', Validators.required],
      new_password: ['', [Validators.required, Validators.minLength(6)]],
      confirm_password: ['', Validators.required]
    });

    this.loadUserData();
  }

  loadUserData() {
    this.authService.getUserData().subscribe(user => {
      if (user) {
        this.profileForm.patchValue({
          full_name: user.full_name,
          username: user.username,
          phone_number: user.phone_number,
          email: user.email,
          description: user.description
        });
        this.toastr.info(`¡Bienvenido, ${user.full_name || user.username}!`, 'Perfil cargado');
      } else {
        this.toastr.warning('No se pudo cargar la información del usuario.');
      }
    });
  }

  onSaveProfile() {
    if (this.profileForm.invalid) {
      this.toastr.error('Por favor completa todos los campos correctamente.');
      return;
    }

    this.isSavingProfile = true;
    this.settingsService.updateProfile(this.profileForm.value).subscribe({
      next: () => {
        this.toastr.success('Perfil actualizado exitosamente.');
        this.isSavingProfile = false;
      },
      error: (err) => {
        this.toastr.error(err.message);
        this.isSavingProfile = false;
      }
    });

    if (this.selectedFile) {
      const formData = new FormData();
      formData.append('file', this.selectedFile);

      this.settingsService.uploadAvatar(formData).subscribe({
        next: (res) => {
          this.toastr.success('Foto de perfil actualizada');
          // Aquí podrías también actualizar el valor en la vista
        },
        error: (err) => this.toastr.error(err.message)
      });
    }

  }

  onChangePassword() {
    if (this.passwordForm.invalid) {
      this.toastr.error('Por favor completa todos los campos de contraseña.');
      return;
    }

    if (this.passwordForm.value.new_password !== this.passwordForm.value.confirm_password) {
      this.toastr.error('Las contraseñas no coinciden.');
      return;
    }

    this.isChangingPassword = true;
    const passwordData = {
      current_password: this.passwordForm.value.current_password,
      new_password: this.passwordForm.value.new_password
    };

    this.settingsService.changePassword(passwordData).subscribe({
      next: () => {
        this.toastr.success('Contraseña actualizada correctamente.');
        this.passwordForm.reset();
        this.isChangingPassword = false;
      },
      error: (err) => {
        this.toastr.error(err.message);
        this.isChangingPassword = false;
      }
    });
  }
  selectedFile!: File | null;
  avatarPreview: string | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];

      const reader = new FileReader();
      reader.onload = () => this.avatarPreview = reader.result as string;
      reader.readAsDataURL(this.selectedFile);
    }
  }


}
