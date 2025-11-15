import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  notifications = 3;
  searchTerm = '';
  userAvatar = 'https://social.webestica.com/assets/images/avatar/placeholder.jpg';

  constructor(private authService: AuthService) {}

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token'); // Verifica si el usuario está autenticado
  }

  logout() {
    this.authService.logout();
    window.location.href = "/home";
  }

  getUsername(): string {
    const userData = localStorage.getItem('user'); // Suponiendo que almacenas el usuario en localStorage
    return userData ? JSON.parse(userData).email : '';
  }

}
