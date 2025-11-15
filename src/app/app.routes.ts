import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { HomeComponent } from './home/home.component';
import { authGuard } from './guards/auth.guard';
import { MyBooksComponent } from './my-books/my-books.component';
import { ExchangesComponent } from './exchanges/exchanges.component';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'books/:username', component: MyBooksComponent },
  { path: 'exchanges', component: ExchangesComponent },

  { path: 'home', component: HomeComponent, canActivate: [authGuard] },

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: '**', redirectTo: 'login' }
];

export default routes;
