import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environments';


interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  full_name?: string;
  disabled?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) { } // 🔥 Se usa el constructor en lugar de inject()

  // Método para registrar un usuario
  register(userData: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData).pipe(
      catchError(error => {
        console.error('Error en el registro:', error);
        return throwError(() => new Error(error.error?.detail || 'Error en el registro.'));
      })
    );
  }

  // Método para iniciar sesión
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      catchError(error => {
        console.error('Error en el inicio de sesión:', error);
        return throwError(() => new Error(error.error?.detail || 'Error en el inicio de sesión.'));
      })
    );
  }

  // Método para obtener los datos del usuario autenticado
  getUserData(): Observable<any> {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      console.warn('No authentication token found');
      return of(null); // Devuelve un Observable con `null` en lugar de lanzar error
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get(`${this.apiUrl}/me`, { headers }).pipe(
      catchError((error) => {
        console.error('Error fetching user data:', error);
        return of(null); // Devuelve `null` si hay un error
      })
    );
  }

  // Método para obtener los últimos 5 usuarios registrados
  getLatestUsers(): Observable<any> {
    const token = this.getToken(); // Obtiene el token de sesión

    if (!token) {
      console.warn('No authentication token found');
      return of([]); // Devuelve un array vacío si no hay token
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get(`${this.apiUrl}/latest-users`, { headers }).pipe(
      catchError((error) => {
        console.error('Error al obtener los últimos usuarios:', error);
        return of([]); // Devuelve un array vacío en caso de error
      })
    );
  }


  // Guardar token en SessionStorage (más seguro que LocalStorage)
  saveToken(token: string): void {
    sessionStorage.setItem('access_token', token);
  }

  // Obtener el token almacenado
  getToken(): string | null {
    return sessionStorage.getItem('access_token');
  }

  // Cerrar sesión eliminando el token
  logout(): void {
    sessionStorage.removeItem('access_token');
  }

  getUserId(): string | null {
    return sessionStorage.getItem('user_id');
  }

  getAllUsers(): Observable<any[]> {
    const token = this.getToken();

    if (!token) {
      console.warn('No authentication token found');
      return of([]);
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<any[]>(`${this.apiUrl}/all-users`, { headers }).pipe(
      catchError((error) => {
        console.error('Error al obtener todos los usuarios:', error);
        return of([]);
      })
    );
  }


}
