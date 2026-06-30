import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details-book',
  imports: [NavbarComponent, CommonModule, FormsModule, RouterModule],
  templateUrl: './details-book.component.html',
  styleUrl: './details-book.component.css'
})
export class DetailsBookComponent implements OnInit {
  book: any = null; // Datos del libro
  bookId: string = '';
  selectedFile: File | null = null;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.bookId = params.get('id') || '';
      console.log('ID recibido:', this.bookId); // 🔹 Verificar en consola

      if (this.bookId) {
        this.loadBookDetails();
      } else {
        console.error('No se encontró el ID del libro en la URL');
        this.router.navigate(['/mis-libros']); // Redirigir si no hay ID
      }
    });
  }


  loadBookDetails(): void {
    this.bookService.getBookById(this.bookId).subscribe(
      (data) => {
        this.book = data;
      },
      (error) => {
        console.error('Error al obtener los detalles del libro:', error);
        alert('No se pudo cargar la información del libro.');
        this.router.navigate(['/mis-libros']);
      }
    );
  }

  updateBook(): void {
    this.bookService.updateBook(this.bookId, this.book).subscribe(
      (response) => {
        alert('Libro actualizado con éxito!');
        this.router.navigate(['/mis-libros']);
      },
      (error) => {
        console.error('Error al actualizar el libro:', error);
        alert('Error al actualizar el libro.');
      }
    );
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      console.log('Archivo seleccionado:', this.selectedFile.name);
    }
  }

  uploadImage(): void {
    if (!this.selectedFile) {
      alert("Por favor, selecciona una imagen.");
      return;
    }

    this.bookService.uploadImage(this.bookId, this.selectedFile).subscribe(
      (response) => {
        this.book.imagen_url = response.imagen_url; // ✅ Actualiza la vista con la nueva imagen
        alert("Imagen subida correctamente.");
      },
      (error) => {
        console.error("Error al subir la imagen:", error);
        alert("Error al subir la imagen.");
      }
    );
  }

  deleteBook(): void {
    const confirmDelete = confirm('¿Estás seguro de que deseas eliminar este libro? Esta acción no se puede deshacer.');
    if (confirmDelete) {
      this.bookService.deleteBook(this.bookId).subscribe(
        (response) => {
          alert(response.message || 'Libro eliminado correctamente.');
          this.router.navigate(['/mis-libros']);
        },
        (error) => {
          console.error('Error al eliminar el libro:', error);
          alert(error.error.detail || 'Error al eliminar el libro.');
        }
      );
    }
  }

}
