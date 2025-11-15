import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  user = {
    name: 'Sam Lanson',
    role: 'Web Developer at Webestica',
    books: 10,
    followers: 2500,
    following: 365
  };

  books: any[] = [];
  recommendedUsers = [
    { name: 'Judy Nguyen', role: 'News anchor' },
    { name: 'Amanda Reed', role: 'Web Developer' },
    { name: 'Billy Vasquez', role: 'News anchor' },
    { name: 'Lori Ferguson', role: 'Web Developer' },
    { name: 'Carolyn Ortiz', role: 'News anchor' }
  ];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchBooks();
  }

  fetchBooks(): void {
    this.http.get<any[]>('http://127.0.0.1:8000/api/books/')
      .subscribe(
        data => this.books = data,
        error => console.error('Error al cargar los libros', error)
      );
  }
}
