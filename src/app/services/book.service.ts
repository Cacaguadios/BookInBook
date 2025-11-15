import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private apiUrl = `${environment.apiUrl}/books`;

  constructor(private http: HttpClient) { }

  // 🔹 Obtener todos los libros
  getBooks(): Observable<any> {
    return this.http.get(`${this.apiUrl}/`);
  }

  // 🔹 Obtener libros de un usuario específico
  getUserBooks(username: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('access_token')}`
    });

    return this.http.get(`${this.apiUrl}/user/${username}`, { headers });
  }


  // 🔹 Subir imagen de un libro
  uploadImage(titulo: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('access_token')}`
    });

    return this.http.post(`${this.apiUrl}/${titulo}/upload-image`, formData, { headers });
  }

  // 🔹 Solicitar un intercambio
  requestExchange(libroSolicitado: string, libroOfrecido: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('access_token')}`
    });

    return this.http.post(`${environment.apiUrl}/exchanges/`,
      { libro_solicitado: libroSolicitado, libro_ofrecido: libroOfrecido }, { headers });
  }

}
