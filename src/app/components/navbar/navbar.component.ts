import { Component, OnInit, Renderer2, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  private router: Router;
  private renderer: Renderer2;
  private document: Document;
  currentTheme: 'light' | 'dark' | 'auto' = 'auto';

  userAvatar: string = 'assets/images/profile.png';
  userName: string = 'Usuario';
  userDescription: string = '';

  constructor(private authService: AuthService) {
    this.router = inject(Router);
    this.renderer = inject(Renderer2);
    this.document = inject(DOCUMENT);
  }

  ngOnInit(): void {
    this.applyStoredTheme();
    this.loadUserData();

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      const storedTheme = localStorage.getItem('theme');
      if (!storedTheme || storedTheme === 'auto') {
        this.applyStoredTheme();
      }
    });
  }

  private applyStoredTheme(): void {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'auto' | null;
    this.updateTheme(storedTheme || 'light');
  }

  private updateTheme(theme: 'light' | 'dark' | 'auto'): void {
    this.currentTheme = theme;
    if (theme === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.renderer.setAttribute(this.document.documentElement, 'data-bs-theme', prefersDark ? 'dark' : 'light');
    } else {
      this.renderer.setAttribute(this.document.documentElement, 'data-bs-theme', theme);
    }
  }

  private loadUserData(): void {
    this.authService.getUserData().subscribe(user => {
      if (user) {
        this.userName = user.full_name || user.username;
        this.userDescription = user.description || '';
        if (user.avatar) {
          this.userAvatar = `http://localhost:8000${user.avatar}`;
        }
      }
    });
  }

  logout(): void {
    localStorage.removeItem('access_token');
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  setTheme(theme: 'light' | 'dark' | 'auto'): void {
    localStorage.setItem('theme', theme);
    this.updateTheme(theme);
  }

}
