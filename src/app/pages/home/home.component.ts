import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, CommonModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  books: any[] = [];

  user: any = null;
  errorMessage: string | null = null;

  latestUsers: any[] = [];

  constructor(
    private bookService: BookService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.getAllBooks();
    this.loadUserData();
    this.loadLatestUsers();
  }

  getAllBooks() {
    this.bookService.getBooks().subscribe(
      (data) => {
        this.books = data;
      },
      (error) => {
        console.error('Error al obtener los libros:', error);
      }
    );
  }

  loadUserData(): void {
    this.authService.getUserData().subscribe(
      (data) => {
        if (data) {
          this.user = data; // Solo asigna si la API devuelve algo
        } else {
          console.warn('No user data available');
        }
      },
      (error) => {
        console.error('Error al obtener los datos del usuario', error);
        this.errorMessage = 'No se pudo cargar la información del usuario.';
      }
    );
  }

  // Método para obtener los últimos 5 usuarios registrados
  loadLatestUsers(): void {
    this.authService.getLatestUsers().subscribe(
      (data) => {
        this.latestUsers = data;
      },
      (error) => {
        console.error('Error al obtener los últimos usuarios:', error);
      }
    );
  }

}
