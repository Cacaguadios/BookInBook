import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('access_token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  updateProfile(profileData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-profile`, profileData, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error updating profile:', error);
        return throwError(() => new Error(error.error?.detail || 'Error updating profile.'));
      })
    );
  }

  changePassword(passwordData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/change-password`, passwordData, { headers: this.getAuthHeaders() }).pipe(
      catchError(error => {
        console.error('Error changing password:', error);
        return throwError(() => new Error(error.error?.detail || 'Error changing password.'));
      })
    );
  }

  uploadAvatar(fileData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/upload-avatar`, fileData, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${sessionStorage.getItem('access_token') || ''}`
      })
    }).pipe(
      catchError(error => {
        console.error('Error subiendo avatar:', error);
        return throwError(() => new Error(error.error?.detail || 'Error al subir la foto de perfil.'));
      })
    );
  }

}
