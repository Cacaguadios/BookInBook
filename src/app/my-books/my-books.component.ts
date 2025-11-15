import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-my-books',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './my-books.component.html',
  styleUrl: './my-books.component.css'
})
export class MyBooksComponent implements OnInit {

  books: any[] = [];
  username: string = '';

  constructor(private route: ActivatedRoute, private bookService: BookService) {}

  ngOnInit(): void {
    this.username = this.route.snapshot.paramMap.get('username') || '';

    if (this.username) {
      console.log("Usuario obtenido de la URL:", this.username);
      this.fetchUserBooks();
    } else {
      console.error("No se encontró el username en la URL.");
    }
  }

  fetchUserBooks(): void {
    this.bookService.getUserBooks(this.username).subscribe(
      data => this.books = data,
      error => console.error('Error al cargar los libros del usuario', error)
    );
  }

}
