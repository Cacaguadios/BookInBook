import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-book',
  imports: [NavbarComponent, CommonModule, FormsModule],
  templateUrl: './create-book.component.html',
  styleUrl: './create-book.component.css'
})
export class CreateBookComponent implements OnInit {
  book = {
    titulo: '',
    autor: '',
    categoria: '',
    descripcion: '',
    dueno: '',
    disponible_para_intercambio: true,
    estado_intercambio: 'disponible'
  };

  user: any = null;
  errorMessage: string | null = null;

  constructor(
    private authService: AuthService,
    private bookService: BookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadUserData();
    this.loadUserEmail();
  }

  loadUserEmail(): void {
    this.authService.getUserData().subscribe(userData => {
      if (userData && userData.email) {
        this.book.dueno = userData.email;  // Asigna el correo del usuario autenticado
      }
    }, error => {
      console.error('Error al obtener los datos del usuario:', error);
    });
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

  createBook(): void {
    this.bookService.createBook(this.book).subscribe(
      response => {
        console.log('Libro creado exitosamente:', response);
        alert('Libro creado con éxito!');
        this.router.navigate(['/mis-libros']);  // Redirige a la lista de libros del usuario
      },
      error => {
        console.error('Error al crear el libro:', error);
        alert('Error al crear el libro. Verifica los datos.');
      }
    );
  }

}
