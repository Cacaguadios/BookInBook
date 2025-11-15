import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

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

  private apiUrl = `${environment.apiUrl}/auth`; // 🔥 Usar environment.ts

  constructor(private http: HttpClient) {}

  // 🔹 Iniciar sesión
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password }, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  // 🔹 Registrar usuario
  register(userData: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  // 🔹 Guardar el token en LocalStorage
  saveToken(token: string): void {
    localStorage.setItem('access_token', token);
  }

  // 🔹 Obtener el token almacenado
  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  // 🔹 Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // 🔹 Cerrar sesión
  logout(): void {
    localStorage.removeItem('access_token');
  }

}
