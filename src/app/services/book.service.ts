import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs';
import { environment } from '../../environments/environments';
import { AuthService } from './auth.service';


interface Book {
  titulo: string;
  autor: string;
  categoria: string;
  descripcion?: string;
  dueno?: string;
  disponible_para_intercambio?: boolean;
  estado_intercambio?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private apiUrl = `${environment.apiUrl}/books`;

  private apiUrl1 = `${environment.apiUrl}/books/user/books`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  // 🔹 Obtener todos los libros
  getBooks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/`);
  }

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
  }

  private getAuthHeaders1(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${sessionStorage.getItem('access_token')}`,
      'Content-Type': 'application/json'
    });
  }

  // 🔹 Crear un libro
  createBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${this.apiUrl}/`, book, { headers: this.getAuthHeaders1() }).pipe(
      catchError(error => {
        console.error('Error al crear el libro:', error);
        return throwError(error);
      })
    );
  }

  // 🔹 Obtener libros de un usuario específico
  getUserBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl1, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error al obtener los libros del usuario:', error);
        return throwError(error);
      })
    );
  }

  // Obtener un solo libro por ID
  getBookById(bookId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${bookId}`, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error al obtener el libro:', error);
        return throwError(error);
      })
    );
  }

  // Actualizar un libro
  updateBook(bookId: string, bookData: any): Observable<any> {
    if (!bookId) {
      console.error('El ID del libro es inválido');
      return throwError(() => new Error('ID de libro inválido'));
    }

    return this.http.put(`${this.apiUrl}/${bookId}`, bookData, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error al actualizar el libro:', error);
        return throwError(error);
      })
    );
  }



  // 🔹 Subir imagen de un libro
  uploadImage(titulo: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append("file", file);

    return this.http.post(`${this.apiUrl}/${titulo}/upload-image`, formData, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error("Error al subir la imagen:", error);
        return throwError(error);
      })
    );
  }

  // 🔹 Eliminar un libro
  deleteBook(bookId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${bookId}`, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error al eliminar el libro:', error);
        return throwError(error);
      })
    );
  }

  // Obtener libros disponibles (excepto los del usuario logueado)
  getAvailableBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.apiUrl}/available/books`, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error al obtener libros disponibles:', error);
        return throwError(error);
      })
    );
  }


  // 🔹 Solicitar un intercambio
  requestExchange(libroSolicitado: string, libroOfrecido: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('access_token')}`
    });

    return this.http.post(`${environment.apiUrl}/exchanges/`,
      { libro_solicitado: libroSolicitado, libro_ofrecido: libroOfrecido }, { headers });
  }



}
