import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { NotificationService } from '../../services/notification.service';
import { CommonModule, DatePipe, NgFor, UpperCasePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [NavbarComponent, CommonModule, NgFor, DatePipe],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css'
})
export class NotificationsComponent implements OnInit {

  notifications: any[] = [];
  allUsers: { id: string, full_name?: string }[] = [];

  constructor(
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.getAllUsers().subscribe(users => {
      // Aseguramos que el ID sea string
      this.allUsers = users.map(u => ({
        id: String(u.id || u._id),
        full_name: u.full_name
      }));

      console.log('👥 Usuarios disponibles:', this.allUsers);

      // 🔁 Notificaciones guardadas
      this.notificationService.getNotifications().subscribe((notis) => {
        this.notifications = notis.map(noti => {
          const senderId = String(noti.from_user || noti.from).trim();
          const fullName = this.getUserNameById(senderId);
          const initials = this.getInitials(fullName);

          return {
            ...noti,
            from: fullName,
            initials,
            from_id: senderId
          };
        });
      });

      // 🔴 Nuevas notificaciones en tiempo real
      this.notificationService.newMessage$.subscribe((notification) => {
        console.log('📨 Notificación recibida:', notification);

        const senderId = String(notification.from_user || notification.from).trim();
        const fullName = this.getUserNameById(senderId);
        const initials = this.getInitials(fullName);

        this.notifications.unshift({
          title: 'Nuevo mensaje',
          message: notification.message || '(sin contenido)',
          from: fullName,
          from_id: senderId,
          initials,
          timestamp: notification.timestamp,
          read: false
        });
      });

    }, error => {
      console.error('❌ Error al obtener usuarios:', error);
    });
  }

  markAllAsRead(): void {
    this.notifications.forEach(noti => {
      if (!noti.read && noti.id) {
        this.notificationService.markAsRead(noti.id).subscribe(() => {
          noti.read = true;
        });
      }
    });
  }

  get unreadCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  private getInitials(fullName: string): string {
    return fullName
      .split(' ')
      .map(n => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  private getUserNameById(id: string): string {
    const user = this.allUsers.find(u => u.id === id);
    return user?.full_name || 'Usuarios';
  }

  goToChat(userId: string): void {
    const noti = this.notifications.find(n => n.from_id === userId && !n.read);
    if (noti && noti.id) {
      this.notificationService.markAsRead(noti.id).subscribe(() => {
        noti.read = true;
        this.router.navigate(['/mensajes'], { queryParams: { userId } });
      });
    } else {
      this.router.navigate(['/mensajes'], { queryParams: { userId } });
    }
  }


}
