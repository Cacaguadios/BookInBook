import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private newMessageSource = new Subject<any>();
  newMessage$ = this.newMessageSource.asObservable();

  constructor(private http: HttpClient) {}

  notifyNewMessage(message: any) {
    this.newMessageSource.next(message);
  }

  getNotifications() {
    const userId = sessionStorage.getItem('user_id');
    return this.http.get<any[]>(`http://localhost:8000/api/notifications/${userId}`);
  }

  markAsRead(notificationId: string) {
    return this.http.put(`http://localhost:8000/api/notifications/${notificationId}/read`, {});
  }

}
