import { Injectable } from '@angular/core';
import { environment } from '../../environments/environments';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MessagingService {

  private socket!: WebSocket;
  private messageSubject = new Subject<any>();

  constructor(private http: HttpClient) {} // Inject HttpClient

  connect(userId: string): void {
    if (this.socket) {
      this.socket.close();
    }

    this.socket = new WebSocket(`${environment.wsUrl}/chat/${userId}`);

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.messageSubject.next(data);
    };

    this.socket.onclose = () => {
      console.log('WebSocket cerrado');
    };

    this.socket.onerror = (error) => {
      console.error('Error de WebSocket:', error);
    };
  }

  sendMessage(to: string, message: string): void {
    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ to, message }));
    } else {
      console.warn('WebSocket no está abierto');
    }
  }

  getMessages(): Observable<any> {
    return this.messageSubject.asObservable();
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.close();
    }
  }

  // messaging.service.ts
  getHistory(userId: string, otherUserId: string) {
    return this.http.get<any[]>(`${environment.apiUrl}/chat/history/${userId}/${otherUserId}`);
  }

  getActiveChats(userId: string) {
    return this.http.get<any[]>(`${environment.apiUrl}/chat/conversations/${userId}`);
  }


}
