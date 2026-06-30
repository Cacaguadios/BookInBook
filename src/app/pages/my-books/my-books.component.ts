import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { Router,RouterModule } from '@angular/router';

@Component({
  selector: 'app-my-books',
  imports: [NavbarComponent, CommonModule,RouterModule],
  templateUrl: './my-books.component.html',
  styleUrl: './my-books.component.css'
})
export class MyBooksComponent implements OnInit {

  user: any = null;
  books: any[] = [];
  errorMessage: string | null = null;
  latestUsers: any[] = [];

  constructor(
    private authService: AuthService,
    private bookService: BookService
  ) { }

  ngOnInit(): void {
    this.loadUserData();
    this.loadBooks();
    this.bookService.getUserBooks().subscribe(
      (books) => {
        this.books = books;
        console.log('Libros obtenidos:', this.books); // 🔹 Verificar en consola
      },
      (error) => {
        console.error('Error al obtener los libros:', error);
      }
    );
    this.loadLatestUsers();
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

  loadBooks(): void {
    this.bookService.getUserBooks().subscribe(
      (data) => {
        this.books = data.filter(book => book); // Asegura que solo muestre libros válidos
      },
      (error) => {
        console.error('Error al obtener los libros', error);
        this.errorMessage = 'No se pudieron cargar los libros.';
      }
    );
  }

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
