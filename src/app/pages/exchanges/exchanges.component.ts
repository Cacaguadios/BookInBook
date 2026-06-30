import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { StateService } from '../../services/state.service';
import { FormsModule } from '@angular/forms';
import { ExchangeService } from '../../services/exchange.service';

@Component({
  selector: 'app-exchanges',
  standalone: true,
  imports: [NavbarComponent, CommonModule, FormsModule],
  templateUrl: './exchanges.component.html',
  styleUrl: './exchanges.component.css'
})
export class ExchangesComponent implements OnInit {
  user: any = null;
  books: any[] = [];
  errorMessage: string | null = null;
  selectedBook: any = null;
  userBooks: any[] = [];
  libroOfrecidoSeleccionado: string = '';
  exchangeRequests: any[] = [];
  receivedRequests: any[] = [];

  constructor(
    private authService: AuthService,
    private bookService: BookService,
    private stateService: StateService,
    private exchangeService: ExchangeService
  ) { }

  onInterestedClick(book: any) {
    this.stateService.setSelectedBook(book);
    const tabElement = document.querySelector('a[href="#tab-3"]') as HTMLElement;
    tabElement?.click();
  }


  ngOnInit(): void {
    this.loadUserData();
    this.bookService.getAvailableBooks().subscribe(
      (data) => {
        this.books = data;
        console.log('Libros disponibles:', this.books);
      },
      (error) => {
        console.error('Error al cargar libros disponibles:', error);
      }
    );
    // Si llega un libro seleccionado desde el StateService
    this.selectedBook = this.stateService.getSelectedBook();
    if (this.selectedBook) {
      this.loadUserBooks();
    }
    this.listenTabChanges();
    // Cargar peticiones enviadas para mostrar el historial
    this.loadExchangeRequests();
    this.loadReceivedRequests();

  }

  loadUserData(): void {
    this.authService.getUserData().subscribe(
      (data) => {
        if (data) {
          this.user = data; // Solo asigna si la API devuelve algo
        } else {
          console.warn('No user data available');
        }
      },
      (error) => {
        console.error('Error al obtener los datos del usuario', error);
        this.errorMessage = 'No se pudo cargar la información del usuario.';
      }
    );
  }

  loadUserBooks() {
    this.bookService.getUserBooks().subscribe({
      next: (data) => {
        this.userBooks = data.filter(book => book.estado_intercambio === 'disponible');
        console.log('Libros del usuario:', this.userBooks);
      },
      error: (err) => {
        console.error('Error al obtener tus libros:', err);
      }
    });
  }

  loadExchangeRequests() {
    this.exchangeService.getSentRequests().subscribe({
      next: (data) => {
        this.exchangeRequests = data;
      },
      error: (err) => {
        console.error('Error al cargar peticiones enviadas:', err);
      }
    });
  }


  enviarPeticion() {
    if (!this.libroOfrecidoSeleccionado) {
      alert('Debes seleccionar un libro para ofrecer.');
      return;
    }

    this.bookService.requestExchange(
      this.selectedBook.titulo,
      this.libroOfrecidoSeleccionado
    ).subscribe({
      next: () => {
        alert('¡Solicitud enviada correctamente!');
        this.selectedBook = null;
        this.stateService.clearSelectedBook();
        this.libroOfrecidoSeleccionado = '';
        this.loadExchangeRequests();
      },
      error: (err) => {
        console.error(err);
        alert('Hubo un error al enviar la solicitud.');
      }
    });
  }

  listenTabChanges() {
    const tab3 = document.querySelector('a[href="#tab-3"]');
    tab3?.addEventListener('click', () => {
      // Al entrar a la pestaña 3, obtiene la última selección del StateService
      this.selectedBook = this.stateService.getSelectedBook();
      if (this.selectedBook) {
        this.loadUserBooks();
      }
    });
  }

  loadReceivedRequests() {
    this.exchangeService.getReceivedRequests().subscribe({
      next: (data) => {
        this.receivedRequests = data;
        console.log('Solicitudes recibidas:', this.receivedRequests);
      },
      error: (err) => {
        console.error('Error al cargar solicitudes recibidas:', err);
      }
    });
  }

  acceptRequest(exchangeId: string) {
    this.exchangeService.acceptExchangeRequest(exchangeId).subscribe({
      next: () => {
        alert('Solicitud aceptada exitosamente');
        this.loadReceivedRequests();
        this.loadExchangeRequests();
      },
      error: (err) => {
        console.error(err);
        alert('Hubo un error al aceptar la solicitud');
      }
    });
  }

  rejectRequest(exchangeId: string) {
    this.exchangeService.rejectExchangeRequest(exchangeId).subscribe({
      next: () => {
        alert('Solicitud rechazada');
        this.loadReceivedRequests();
        this.loadExchangeRequests();
      },
      error: (err) => {
        console.error(err);
        alert('Hubo un error al rechazar la solicitud');
      }
    });
  }


}
