import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { MessagingService } from '../../services/messaging.service';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import calendar from 'dayjs/plugin/calendar';
import 'dayjs/locale/es';
import { NotificationService } from '../../services/notification.service';

dayjs.extend(localizedFormat);
dayjs.extend(calendar);
dayjs.locale('es');

@Component({
  selector: 'app-messaging',
  standalone: true,
  imports: [NavbarComponent, CommonModule, FormsModule],
  templateUrl: './messaging.component.html',
  styleUrl: './messaging.component.css'
})
export class MessagingComponent implements OnInit, OnDestroy {

  @ViewChild('scrollAnchor', { static: false }) scrollAnchor!: ElementRef;


  currentUserId!: string;
  messageText: string = '';
  messages: any[] = [];
  subscription!: Subscription;

  activeChats: {
    user: { id: string; full_name: string; avatar: string };
    lastMessage: string;
    unreadCount: number;
  }[] = [];

  selectedUser: any = null;
  defaultAvatar: string = 'assets/images/avatar/default.jpg';
  allUsers: { id: string; username: string; full_name?: string; avatar?: string; email?: string }[] = [];


  constructor(
    private messagingService: MessagingService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentUserId = this.authService.getUserId()!;
    this.messagingService.connect(this.currentUserId);

    // Traer usuarios + conversaciones activas
    Promise.all([
      this.messagingService.getActiveChats(this.currentUserId).toPromise(),
      this.authService.getAllUsers().toPromise()
    ]).then(([conversations = [], allUsers = []]) => {
      this.allUsers = allUsers.filter(u => u.id !== this.currentUserId);

      this.activeChats = conversations.map((conv: any) => {
        const userData = this.allUsers.find((u: any) => u.id === conv._id);
        return {
          user: {
            id: conv._id,
            full_name: userData?.full_name || 'Usuario desconocido',
            avatar: userData?.avatar ? `http://localhost:8000${userData.avatar}` : this.defaultAvatar
          },
          lastMessage: conv.lastMessage,
          unreadCount: 0
        };
      });

      // Revisar si hay un chat en query param
      this.route.queryParams.subscribe(params => {
        const userId = params['userId'];
        if (userId) {
          const user = this.allUsers.find(u => u.id === userId);
          if (user) {
            this.startConversation(user);
          }
        }
      });
    });

    // Suscribirse a mensajes entrantes
    this.subscription = this.messagingService.getMessages().subscribe(msg => {
      const otherUserId = msg.from === this.currentUserId ? msg.to : msg.from;
      const isIncoming = msg.from !== this.currentUserId;

      // Actualizar mensajes en la conversación abierta
      if (
        this.selectedUser &&
        (msg.from === this.selectedUser.id || msg.to === this.selectedUser.id)
      ) {
        this.messages.push(msg);
        this.scrollToBottom();
      }

      // Actualizar lista de chats
      const existingIndex = this.activeChats.findIndex(chat => chat.user.id === otherUserId);

      if (existingIndex !== -1) {
        const existingChat = this.activeChats[existingIndex];
        const updatedChat = {
          ...existingChat,
          lastMessage: msg.message,
          unreadCount: isIncoming && (!this.selectedUser || this.selectedUser.id !== otherUserId)
            ? (existingChat.unreadCount || 0) + 1
            : existingChat.unreadCount
        };

        this.activeChats.splice(existingIndex, 1);
        this.activeChats.unshift(updatedChat);
      } else {
        const userData = this.allUsers.find(u => u.id === otherUserId);
        if (userData) {
          this.activeChats.unshift({
            user: {
              id: userData.id,
              full_name: userData.full_name || 'Usuario desconocido',
              avatar: userData.avatar ? `http://localhost:8000${userData.avatar}` : this.defaultAvatar

            },
            lastMessage: msg.message,
            unreadCount: isIncoming ? 1 : 0
          });
        }
      }

      if (!this.selectedUser || this.selectedUser.id !== otherUserId) {
        this.notificationService.notifyNewMessage({
          from: msg.from,
          message: msg.message,
          timestamp: msg.timestamp
        });
      }
    });
  }

  openChat(user: any): void {
    this.selectedUser = user;
    this.messages = [];

    // Marcar como leído
    const chat = this.activeChats.find(c => c.user.id === user.id);
    if (chat) chat.unreadCount = 0;


    this.messagingService.getHistory(this.currentUserId, user.id).subscribe(history => {
      this.messages = history;
      setTimeout(() => this.scrollToBottom(), 100);
    });
  }

  sendMessage(): void {
    if (this.messageText.trim() && this.selectedUser) {
      this.messagingService.sendMessage(this.selectedUser.id, this.messageText);
      this.messageText = '';
    }
  }

  scrollToBottom(): void {
    try {
      this.scrollAnchor.nativeElement.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      console.error('No se pudo hacer scroll al final:', err);
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.messagingService.disconnect();
  }

  startConversation(user: any): void {
    this.selectedUser = user;
    this.messages = [];

    // Marcar como leído
    const chat = this.activeChats.find(c => c.user.id === user.id);
    if (chat) chat.unreadCount = 0;


    this.messagingService.getHistory(this.currentUserId, user.id).subscribe(history => {
      this.messages = history;
      setTimeout(() => this.scrollToBottom(), 100);
    });
  }

  formatMessageTime(isoString: string): string {
    return dayjs(isoString).calendar(null, {
      sameDay: '[hoy a las] h:mm A',
      nextDay: '[mañana a las] h:mm A',
      nextWeek: 'dddd [a las] h:mm A',
      lastDay: '[ayer a las] h:mm A',
      lastWeek: '[el] dddd [a las] h:mm A',
      sameElse: 'DD MMM, h:mm A'
    });
  }

}
