import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

export interface ExchangeRequest {
  libro_solicitado: string;
  libro_ofrecido: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExchangeService {

  private apiUrl = `${environment.apiUrl}/exchanges`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // Crear una solicitud de intercambio
  createExchangeRequest(data: ExchangeRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/`, data, { headers: this.getAuthHeaders() });
  }

  getSentRequests(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/exchanges/sent`, { headers: this.getAuthHeaders() });
  }


  // Obtener solicitudes recibidas
  getReceivedRequests(): Observable<any> {
    return this.http.get(`${this.apiUrl}/received`, { headers: this.getAuthHeaders() });
  }

  // Aceptar solicitud de intercambio
  acceptExchangeRequest(exchangeId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${exchangeId}/accept`, {}, { headers: this.getAuthHeaders() });
  }

  // Rechazar solicitud de intercambio
  rejectExchangeRequest(exchangeId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${exchangeId}/reject`, {}, { headers: this.getAuthHeaders() });
  }

}
