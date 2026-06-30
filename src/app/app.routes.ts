import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';
import { SingInComponent } from './pages/sing-in/sing-in.component';
import { SingUpComponent } from './pages/sing-up/sing-up.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { CreateBookComponent } from './pages/create-book/create-book.component';
import { DetailsBookComponent } from './pages/details-book/details-book.component';
import { FeedComponent } from './pages/feed/feed.component';
import { MessagingComponent } from './pages/messaging/messaging.component';
import { MyBooksComponent } from './pages/my-books/my-books.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ExchangesComponent } from './pages/exchanges/exchanges.component';

export const routes: Routes = [
  { path: '', component: SingInComponent }, // Cambia esto para evitar redireccionamientos innecesarios
  { path: 'login', component: SingInComponent },
  { path: 'register', component: SingUpComponent },
  { path: 'home', component: HomeComponent },
  { path: 'misLibros', component: MyBooksComponent },
  { path: 'mensajes', component: MessagingComponent },
  { path: 'notificaciones', component: NotificationsComponent },
  { path: 'ajustes', component: SettingsComponent },
  { path: 'crearLibro', component: CreateBookComponent },
  { path: 'detallesLibro/:id', component: DetailsBookComponent },
  { path: 'intercambios', component: ExchangesComponent },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];


